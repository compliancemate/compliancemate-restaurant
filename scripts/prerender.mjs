import { readFile, writeFile, mkdir, rm } from 'node:fs/promises';
import { resolve, dirname } from 'node:path';
import { pathToFileURL } from 'node:url';

const dist = resolve('dist');
const serverDir = resolve('.ssg-server');
const { render, getPageMeta, metadataTags } = await import(pathToFileURL(resolve(serverDir, 'entry-server.js')).href);
const template = await readFile(resolve(dist, 'index.html'), 'utf8');
const sitemap = await readFile(resolve(dist, 'sitemap.xml'), 'utf8');
const origin = 'https://www.compliancematerestaurant.in';
const urls = [...sitemap.matchAll(/<loc>\s*([^<]+)\s*<\/loc>/g)].map(m => new URL(m[1].trim()));
if (!urls.length || urls.some(url => url.origin !== origin || url.search || url.hash)) {
  throw new Error('Sitemap is empty or contains unexpected URL(s).');
}
const paths = [...new Set(urls.map(url => url.pathname.replace(/\/+$/, '') || '/'))];
if (!paths.includes('/')) throw new Error('Homepage missing from sitemap.');
const escapeHtml = value => String(value).replace(/[&<>"']/g, char => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[char]));
const safeJson = value => JSON.stringify(value).replace(/</g, '\\u003c');
const escapeRegex = value => value.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');

function buildHtml(path, meta, markup) {
  let html = template;
  if (!html.includes('<div id="root"></div>')) throw new Error('React root placeholder not found.');
  html = html.replace('<div id="root"></div>', () => `<div id="root" data-prerendered-path="${escapeHtml(path)}">${markup}</div>`);
  html = html.replace(/<title>[^]*?<\/title>/i, () => `<title>${escapeHtml(meta.fullTitle)}</title>`);
  let head = '';
  for (const [attribute, key, value] of metadataTags(meta)) {
    // Remove matching template metadata before adding route-specific values.
    const regex = new RegExp(`<meta\\b[^>]*\\b${attribute}=["']${escapeRegex(key)}["'][^>]*>`, 'gi');
    html = html.replace(regex, '');
    head += `\n  <meta ${attribute}="${key}" content="${escapeHtml(value)}" />`;
  }
  html = html.replace(/<link\b[^>]*\brel=["']canonical["'][^>]*>/gi, '');
  if (meta.known) {
    head += `\n  <link rel="canonical" href="${escapeHtml(meta.url)}" />`;
    head += `\n  <script type="application/ld+json" id="page-schema">${safeJson({ '@context': 'https://schema.org', '@graph': meta.graph })}</script>`;
  }
  return html.replace('</head>', () => `${head}\n</head>`);
}

async function generate(path, file, expectedKnown) {
  const meta = getPageMeta(path);
  if (meta.known !== expectedKnown) throw new Error(`Unexpected route metadata: ${path}`);
  const markup = await render(path);
  if (!/<h1(?:\s|>)/i.test(markup) || !/<main(?:\s|>)/i.test(markup) || markup.includes('Loading page…')) {
    throw new Error(`Incomplete HTML: ${path}`);
  }
  const target = resolve(dist, file);
  if (!target.startsWith(dist + (process.platform === 'win32' ? '\\' : '/'))) throw new Error('Invalid output path');
  await mkdir(dirname(target), { recursive: true });
  await writeFile(target, buildHtml(path, meta, markup));
  console.log(`Pre-rendered ${path} → ${file}`);
}

for (const path of paths) {
  if (!/^\/(?:[a-z0-9-]+(?:\/[a-z0-9-]+)*)?$/.test(path)) throw new Error(`Unexpected route: ${path}`);
  await generate(path, path === '/' ? 'index.html' : `${path.slice(1)}.html`, true);
}
await generate('/__not-found', '404.html', false);
await rm(serverDir, { recursive: true, force: true });
console.log(`Static generation complete: ${paths.length} pages + 404.`);
