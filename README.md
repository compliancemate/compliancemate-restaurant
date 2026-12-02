# Compliance Mate — Restaurant & Café Setup

React JSX + Tailwind CSS v4 + Vite. Premium hospitality consultancy with an original interactive 3D concept studio for `compliancematerestaurant.in`.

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
- Original WebGL restaurant concept studio: overview, dining, kitchen and floor-plan presets; orbit by dragging or using arrow keys; zoom, reset and pause controls. Native WebGL, no new npm dependencies. A static WebP view for each preset works when GPU rendering is unavailable. Motion stops when hidden/off-screen and respects reduced-motion preferences.
- Refined editorial hero, subtle perspective depth on service cards, and scroll reveal effects.
- Image-led service cards, redesigned home, about, services and contact pages, six service-detail pages, and a three-article insights section. The previously missing blog routes have been restored.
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

## Update the existing GitHub project

Do not create a new repository. Back up your project, extract this archive, then copy its contents into your existing project folder (keep its `.git` directory). If you made changes after providing the original ZIP, merge them rather than replacing those files. From the existing folder, run `git status`, `npm ci`, `npm run dev` and `npm run build`. Review `git diff`, then commit and push to the existing production branch. Vercel will redeploy automatically if already connected. No DNS changes are required.

## Tracking and consent

The provided GA4 and Meta Pixel IDs and tracking snippets are retained; the invalid Meta noscript image was moved from the document head to the body. The uploaded site loads these trackers directly and does not implement a tracking consent manager; this behavior has not been changed. Review privacy notice, cookie consent and personal-data handling before advertising. This update does not establish or verify conversion tracking, and does not add any new tracking events.

## Verification performed

- Checked JS/JSX syntax, relative imports and Lucide exports across all 28 source files; Tailwind v4 compilation succeeded.
- Rendered the React homepage using the uploaded dependency versions and an offline browser harness (MemoryRouter substituted for BrowserRouter in the test harness only). Checked 1440px desktop, 390px mobile without horizontal overflow, the four model-view tabs, and navigation to About, Services, Contact, Blogs and a blog article. No JavaScript exceptions in those checks.
- Rendered the four static 3D views from the same scene geometry with a software rasterizer.
- Full Vite production build and native GPU/WebGL rendering could not be tested: the uploaded dependencies were Windows-specific, package registry access was unavailable, and the sandbox browser did not expose WebGL. Run the actual Vite build and exercise the 3D controls on a WebGL-enabled browser before publishing. Verify tracking in Analytics/Events Manager after deployment. External fonts and stock photo delivery were not tested. No claim is made that all devices will render at a particular frame rate.

## Cinematic scroll edition (December 2026)

The redesigned homepage introduces a locally hosted image-led hero, an editorial type system (Cormorant Garamond with existing font fallbacks), a four-stage pinned restaurant development story, a six-service horizontal scroll rail, a lazy-loaded existing WebGL studio, a hospitality format selector and a photographic closing consultation section. All content is presented in ordinary page flow on smaller screens and for visitors who request reduced motion. The story uses conceptual still-image transitions, not a photorealistic real-time building morph. The scroll system uses native sticky positioning, passive scroll listeners and animation-frame updates: no GSAP, Lenis or additional npm packages are required.

The new local WebP images were derived from the previously supplied AI-generated illustrative marketing visuals. They are not evidence of actual client projects or staff. Existing stock images on secondary pages retain their original remote sources and fallback images; verify licensing and availability before publishing.

Preserved: existing routes, forms, WhatsApp links, GA4/Meta Pixel IDs and snippets, sitemap, robots.txt, Vercel config and dependency lockfile. Tracking consent controls and actual lead event measurement have not been implemented in this edition. The pre-existing tags are retained verbatim; review consent/privacy requirements before public advertising.

### Installation

Back up the live working tree and retain its `.git` directory. Copy the files from this ZIP into the working tree (merge newer changes if needed), then run `npm ci`, `npm run dev`, and `npm run build` before committing. Do not copy `node_modules` between operating systems. The archive excludes `.git` and `node_modules`.

### Verification performed

- Transpiled JSX/JS and verified relative imports and Lucide exports.
- Compiled Tailwind CSS with the project's installed Tailwind package.
- Tested the React interface in an offline Chromium harness with local assets and a memory router: four story stages, scroll rail movement, 3D static view controls, format selector, desktop and mobile widths, reduced motion fallback, and main/blog page navigation. No page errors observed in those checks.
- A full Vite production build could not run here because the uploaded dependencies contain Windows native Rollup binaries, not the Linux binary needed in this environment. Live GPU rendering, remote fonts/photos, actual tracking delivery, enquiry submission and production deploy remain to be verified locally/on Vercel.
