# Compliance Mate — Restaurant & Café Setup

React JSX + Tailwind CSS v4 + Vite. Premium hospitality consultancy redesign for `compliancematerestaurant.in`.

## Start locally

Use a current, supported Node.js LTS release (Node 22 LTS works with the project's declared Vite generation; use a supported release that also satisfies the packages' engines).

```powershell
npm ci
npm run dev
```

Open the URL shown by Vite (usually http://localhost:5173).

```powershell
npm run build
npm run preview
```

The archive intentionally excludes `node_modules`, `.git` and `dist`. Do not copy your old Windows `node_modules` into this folder. If npm's install-script approval warning appears, review the package and approve the expected esbuild script according to the npm version in use. If `rollup.win32-x64-msvc.node` is blocked by Windows Application Control, this is a Windows policy issue rather than a React source error. Ask the administrator to review the Code Integrity event and approve trusted tooling; do not disable security policies simply to run the site.

## What changed

- Central Tailwind v4 `@theme` tokens in `src/index.css`; Playfair Display and Manrope, original brand logo converted to WebP, mobile/desktop navigation.
- Animated five-slide hero with pause, previous/next and slide selection; hover and scroll reveal effects with reduced-motion support.
- Image-led service cards, redesigned home, about, services and contact pages, six service-detail pages, and a new three-article insights section.
- Existing phone, WhatsApp enquiry flow, input validation, office address, Google Maps and service-specific form selection retained. The source project did not contain a Google Sheets integration. The form opens a prepared WhatsApp message and requires the visitor to send it; it does not save enquiries to a database.
- No invented projects, client counts, testimonials or social profile URLs. Add verified Instagram/Facebook links once created.
- Metadata, sitemap, robots.txt, favicon and Vercel SPA rewrites. Dynamic metadata is client-side; server-rendered SEO is not included.

## Content / images

- `src/data/services.js`: service descriptions and routes.
- `src/pages/Blogs.jsx`: editorial articles.
- `src/data/photos.js`: high-resolution remote Unsplash photo URLs with responsive sizing. The original low-resolution JPEGs are included as offline/error fallbacks. The execution environment could not retrieve or verify the remote image files; preview them in a connected browser and confirm each stock image's licence and relevance before publishing. Replace with approved local WebP images for production if desired. Photos are illustrative, not claimed to depict completed Compliance Mate projects. Google Fonts also load externally, with local font-family fallbacks.
- `src/components/StickyForm.jsx`: existing WhatsApp enquiry form.
- `src/components/Navbar.jsx`, `Footer.jsx`: company logo and contact links.

## Deploy on Vercel

Create or use your restaurant website GitHub repository. Push the source files (not node_modules), import the repository into a separate Vercel project, select Vite, set build command `npm run build` and output directory `dist`. Add `compliancematerestaurant.in` and use the DNS records Vercel shows for your particular project. A commercial business site requires a hosting plan that permits commercial use. Direct refreshes on client routes are covered by `vercel.json`.

## Verification performed

JS/JSX syntax, relative import paths, icon names against the supplied Lucide package and Tailwind theme compilation checked. The full Vite build and browser visual testing could not be completed because registry access failed in the execution environment. Run the commands above on your computer before deploying.
