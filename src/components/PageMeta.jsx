import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import services from '../data/services';
import { articles } from '../data/articles';

const BASE = 'https://www.compliancematerestaurant.in';
const ORGANIZATION = `${BASE}/#organization`;
const WEBSITE = `${BASE}/#website`;
const DEFAULT_IMAGE = '/images/cinema-hero-desktop-v2.webp';
const pages = {
  '/': ['Restaurant & Café Setup Consultants', 'Compliance Mate provides end-to-end restaurant and café setup consultancy: location strategy, financial planning, menu development, chef and kitchen setup, compliance and launch.'],
  '/about': ['About Our Restaurant Consultancy', 'Learn about Compliance Mate and its approach to restaurant and café concept planning, commercial feasibility, culinary development and launch preparation.'],
  '/services': ['Restaurant & Café Setup Services', 'Explore restaurant setup services including location selection, menu development, financial planning, chef and kitchen setup, licensing and launch support.'],
  '/contact': ['Contact Our Restaurant Setup Consultants in Noida', 'Discuss your restaurant or café project with Compliance Mate in Noida, Uttar Pradesh. Contact our consultancy team on +91 97738 70268.'],
  '/blogs': ['Restaurant Business & Setup Guides', 'Explore practical restaurant business guides covering location selection, setup budgets, working capital and menu development.'],
};
const serviceTitles = {
  'location-strategy': 'Restaurant Location & Feasibility Consulting',
  'menu-development': 'Restaurant Menu & Recipe Development Services',
  'financial-planning': 'Restaurant Financial Planning & Setup Budget',
  'kitchen-setup': 'Commercial Kitchen Setup & Chef Recruitment',
  'licensing': 'Restaurant Licensing & Compliance Consultancy',
  'restaurant-launch': 'Restaurant Opening & Launch Consultancy',
};

function setMeta(attribute, key, content) {
  let tag = document.head.querySelector(`meta[${attribute}="${key}"]`);
  if (!tag) {
    tag = document.createElement('meta');
    tag.setAttribute(attribute, key);
    document.head.appendChild(tag);
  }
  tag.setAttribute('content', content);
}

function setCanonical(url) {
  let tag = document.head.querySelector('link[rel="canonical"]');
  if (!url) { tag?.remove(); return; }
  if (!tag) {
    tag = document.createElement('link');
    tag.rel = 'canonical';
    document.head.appendChild(tag);
  }
  tag.href = url;
}

function setPageSchema(graph) {
  let script = document.getElementById('page-schema');
  if (!graph.length) { script?.remove(); return; }
  if (!script) {
    script = document.createElement('script');
    script.id = 'page-schema';
    script.type = 'application/ld+json';
    document.head.appendChild(script);
  }
  script.textContent = JSON.stringify({ '@context': 'https://schema.org', '@graph': graph });
}

// Shared by the browser and the static build; no DOM access here.
export function getPageMeta(pathname) {
    const path = pathname.replace(/\/+$/, '') || '/';
    const service = services.find(s => s.path === path);
    const article = articles.find(a => `/blogs/${a.slug}` === path);
    const page = Object.hasOwn(pages, path) ? pages[path] : null;
    const known = Boolean(page || service || article);
    const url = `${BASE}${path}`;
    const title = service ? (serviceTitles[service.slug] || service.title) : article?.title || page?.[0] || 'Page Not Found';
    const description = service?.description || article?.intro || page?.[1] || 'The requested page could not be found.';
    const image = `${BASE}${article?.image || DEFAULT_IMAGE}`;
    const fullTitle = `${title} | Compliance Mate`;
    if (!known) return { known, url, fullTitle, description, image, type: 'website', graph: [] };
    const graph = [];
    const webPage = {
      '@type': path === '/about' ? 'AboutPage' : path === '/contact' ? 'ContactPage' : (path === '/blogs' || path === '/services') ? 'CollectionPage' : 'WebPage',
      '@id': `${url}#webpage`, url, name: fullTitle, description,
      isPartOf: { '@id': WEBSITE }, inLanguage: 'en-IN',
      about: { '@id': ORGANIZATION },
    };
    graph.push(webPage);
    if (path !== '/') {
      const crumbs = [{ name: 'Home', item: `${BASE}/` }];
      if (service) crumbs.push({ name: 'Services', item: `${BASE}/services` });
      if (article) crumbs.push({ name: 'Blogs', item: `${BASE}/blogs` });
      crumbs.push({ name: service?.title || article?.title || ({ '/about': 'About Us', '/services': 'Services', '/contact': 'Contact', '/blogs': 'Blogs' }[path] || title), item: url });
      graph.push({ '@type': 'BreadcrumbList', '@id': `${url}#breadcrumb`, itemListElement: crumbs.map((c, i) => ({ '@type': 'ListItem', position: i + 1, ...c })) });
      webPage.breadcrumb = { '@id': `${url}#breadcrumb` };
    }
    if (service) {
      graph.push({ '@type': 'Service', '@id': `${url}#service`, name: service.title, serviceType: service.title, description: service.description, url, provider: { '@id': ORGANIZATION } });
      webPage.mainEntity = { '@id': `${url}#service` };
    }
    if (article) {
      graph.push({ '@type': 'BlogPosting', '@id': `${url}#article`, headline: article.title, description: article.intro, image: [image], url, author: { '@type': 'Organization', name: 'Compliance Mate editorial', url: `${BASE}/about` }, publisher: { '@id': ORGANIZATION }, mainEntityOfPage: { '@id': `${url}#webpage` }, inLanguage: 'en-IN' });
      webPage.mainEntity = { '@id': `${url}#article` };
    }
    return { known, url, fullTitle, description, image, type: article ? 'article' : 'website', graph };
}

export function metadataTags(meta) {
  const { known, url, fullTitle, description, image, type } = meta;
  return [
    ['name', 'description', description],
    ['name', 'robots', known ? 'index, follow, max-image-preview:large' : 'noindex, follow'],
    ['property', 'og:title', fullTitle],
    ['property', 'og:description', description],
    ['property', 'og:url', url],
    ['property', 'og:type', type],
    ['property', 'og:image', image],
    ['name', 'twitter:title', fullTitle],
    ['name', 'twitter:description', description],
    ['name', 'twitter:image', image],
  ];
}

export default function PageMeta() {
  const { pathname } = useLocation();
  useEffect(() => {
    const meta = getPageMeta(pathname);
    document.title = meta.fullTitle;
    for (const [attribute, key, content] of metadataTags(meta)) setMeta(attribute, key, content);
    setCanonical(meta.known ? meta.url : null);
    setPageSchema(meta.graph);
  }, [pathname]);
  return null;
}
