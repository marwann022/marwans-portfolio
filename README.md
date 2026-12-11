# Marwan Elgammal, portfolio

A document-shaped portfolio for product and UI/UX work: four case studies, a visual archive, and a contact page.

[Live site](https://marwans-portfolio-wine.vercel.app/) · Work: `/work` · Archive: `/archive`

## Structure

- `/` Home: who he is, one sentence on what he does, four projects, one action.
- `/work` Four case studies, ordered for product and UI roles.
- `/work/:slug` Case study: title and one line, metadata rail, cover, the short version, sticky section nav, context, decisions (what, why, what it cost), craft, result, next project.
- `/archive` Identities, campaigns and visual work.
- `/archive/:slug` One collection.
- `/contact` Email with a copy button, availability, reply time.

Old `/projects` and `/projects/:slug` URLs redirect to `/work`, so links in applications that have already gone out keep working.

## Content rules

Every case study says what shipped, what changed and what would be measured next. Where a project did not ship, the page says so. No metric, client name or testimonial is published without a source.

## Run locally

```bash
npm ci
npm run dev
npm run build
npm test
npm run preview
```

Stack: Vue 3, Vue Router, Vite, Tailwind CSS, locally hosted Urbanist and Bodoni Moda, Font Awesome Free.

## Design system

`src/styles/tokens.css` holds the whole system: one type scale (12, 14, 16, 20, 28, 40, 64, 96), spacing in 4px steps up to 128, radii of 0 and 4, durations of 120 to 320ms. `src/styles/index.css` is the base layer and the route transitions. `src/styles/portfolio.css` is the layout: a 12-column grid with a 3-column metadata rail, hairlines instead of cards, and one accent (`#7d2028`) used only for links, the active section and the decision numbers.

Nothing renders below 12px. Bodoni Moda appears at most once per page, as a whole quote, never as an accented word inside a headline.

## Motion

- One shared-element transition from a project card into the case study cover, via `document.startViewTransition`, 320ms, both directions. Skipped entirely under `prefers-reduced-motion: reduce`.
- Two scroll effects, CSS only and guarded by `@supports (animation-timeline: view())`: screenshots settle from `scale(1.03)` and section rules draw in.
- No parallax, no pointer tilt, no hover rotation, no scroll hijacking.
- Case studies respond to `ArrowLeft` and `ArrowRight`, and to a 60px horizontal swipe on touch. The next project's cover is prefetched on idle. A bottom rail appears after the decisions section so the next-project action exists before the reader reaches the end.

## Images

`npm run images` regenerates `public/opt/` from the source screens and rewrites `src/data/imageManifest.json`. Each screen gets an 800px WebP and a second derivative up to 1600px, plus its real pixel dimensions, which the components use for `srcset` and for reserving the frame before the file lands. The manifest is committed, so a deploy never depends on the image step running.

## Content and assets

- Project records: `src/data/projects.js`, `src/data/vactives.js`.
- Case study structure and copy: `src/data/caseStudies.js`.
- Screens per project: `src/data/projectPresentation.js`.
- Archive collections: `src/data/gallery.js`, thumbnails in `src/data/archivePreviews.json`.
- Asset provenance: `content/portfolio-assets.md`.
- CV: `public/Marwan_Elgammal_CV.pdf`.

## Sharing and deployment

`npm run build` writes standalone HTML for every public route, including the legacy `/projects` paths, with per-route titles, descriptions, canonical URLs, an image and a sitemap. Vue still renders the page in the browser.

The public origin defaults to `https://marwans-portfolio-wine.vercel.app`; set `VITE_SITE_URL` for a custom domain. `vercel.json` keeps client routes working, excludes file requests from the fallback, and sets CSP, clickjacking, MIME sniffing, referrer and permission headers.

Validate before publishing:

```bash
npm ci
npm run build
npm test
npm audit --omit=dev
npm run preview
```
