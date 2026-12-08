# Static generation setup — Compliance Mate Restaurant

This update uses your existing React components, Vite, and sitemap. It adds no npm dependencies. `npm run dev` remains a normal SPA development server. `npm run build` now builds client assets, a temporary server entry, and generates HTML for each URL in `public/sitemap.xml` plus `404.html`. The `.ssg-server` directory is temporary and not deployed.

## Installation

1. Back up or commit your current local project. Extract the patch into the existing project root, replacing files and merging folders. Do not remove the existing `public` images, IndexNow key, or sitemap.
2. Run `npm run build` (with the dependencies already installed). Expect `Static generation complete: 14 pages + 404.`
3. Run `npm run preview`, then open the printed local URL. Refresh the homepage, a service page and a blog page. Verify horizontal scrolling and 3D studio at normal zoom, navigation and contact form fields. Open browser DevTools to check hydration warnings or runtime errors. Preview is a static HTML server; final HTTP routing behavior should be verified on Vercel.
4. Use View Page Source (Ctrl+U) on an individual service or blog URL and search for its `h1`, canonical and `page-schema`; these should already be in the HTML.
5. If all local checks pass, commit and push. Vercel must run `npm run build` and publish `dist`. The old global SPA rewrite is replaced by clean static URLs; the `www` domain remains the assumed canonical host. Test a nonexistent URL after deployment to confirm HTTP 404.

## Adding pages

Add the new route, content/metadata and its canonical URL to the sitemap before building. Generation fails if the sitemap includes an unrecognized route or the React HTML is incomplete; it does not silently publish a blank page.

## Validation and limitations

All 14 pages and the 404 rendered successfully in a separate React/TypeScript transpilation test using the versions included in the uploaded project. HTML was checked for visible headings, canonical links, metadata uniqueness and JSON-LD validity. Static homepage rendering with JavaScript disabled was checked in Chromium at 1366×600 and 390×844 using the previously compiled CSS. The complete Vite build was blocked by the uploaded Windows-only native Rollup binary and unavailable Linux dependency downloads. Browser hydration, full interactive regression tests and Vercel routing still need local/deployment verification. Existing animation, contact form, logo assets, tracking, and content files are unchanged. No ranking guarantee is implied.
