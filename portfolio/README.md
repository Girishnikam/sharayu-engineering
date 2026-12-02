# Sharayu Engineering — Website

Static, SEO-friendly company website for **Sharayu Engineering** (*Complete Fire Solution*), built with
React 19, React Router and Vite. Every route is prerendered to static HTML at build time, so search
engines and social previews see the full page content, titles, descriptions and structured data.

## Requirements

- Node.js **20.19+** or **22.12+** (CI uses Node 22)

## Commands

| Command | What it does |
|---|---|
| `npm install` | Install dependencies |
| `npm run dev` | Start the dev server at http://localhost:5173 |
| `npm run lint` | Run ESLint |
| `npm run build` | Client build → SSR build → prerender all routes into `dist/` |
| `npm run preview` | Serve the production build from `dist/` |

## Project structure

```
src/
  content/        ← ALL page copy and company data (edit text here, not in components)
    site.js         brand, contact details, navigation, footer, SEO defaults
    home.js about.js services.js process.js industries.js
    clients.js areas.js contact.js notFound.js
  routes/routeMeta.js  ← route list, breadcrumbs, SEO lookup, static paths
  App.jsx         ← maps route ids to page components
  pages/          ← one component per page (render content, no hardcoded copy)
  components/
    layout/       Header, Footer, Layout (head tags, scroll restoration)
    sections/     reusable page sections (service grid, process steps, …)
    ui/           primitives (Heading, IconCard, PageHero, Media, Icon, Logo, …)
  seo/            head-tag + JSON-LD builders shared by the browser and the prerenderer
  styles/         design tokens (brand colours, type scale) and global styles
  entry-client.jsx / entry-server.jsx
scripts/prerender.mjs  ← writes per-route HTML, 404.html, sitemap.xml, robots.txt
```

All company facts must come from [`docs/COMPANY_PROFILE.md`](../docs/COMPANY_PROFILE.md). Do not invent clients,
numbers, certifications or contact details.

## Common edits

- **Change text** — edit the matching file in `src/content/`.
- **Add a service** — add an entry to `services` in `src/content/services.js`. Its detail page, card,
  footer link, sitemap entry and structured data are generated automatically. Icons are
  [Lucide](https://lucide.dev/icons) names registered in `src/components/ui/Icon.jsx`.
- **Add a page** — add content in `src/content/`, a component in `src/pages/`, an entry in
  `src/routes/routeMeta.js`, its component in the `pages` map in `src/App.jsx`, and (optionally) a nav link in `site.js`.

## Images (logo, photos, client logos)

Put files in `public/images/` and reference them by path in the content files. Until a path is set, a
branded placeholder is shown, so the site never displays broken images.

| What | Where to set it |
|---|---|
| Logo | `site.brand` in `site.js` — `headerLogo` (header), `footerLogo` (white version for the footer), `logo` (structured data) |
| Social share image (1200×630) | `site.seo.ogImage` in `site.js` |
| Home hero photo | `home.hero.image` in `home.js` |
| About photo | `about.image` in `about.js` |
| Service photos | `image` on each service in `services.js` |
| Client logos | `logo` on each client in `clients.js` — **only with the client's permission** |

Logo files (all vector SVG, recreated from the company's logo artwork): `images/logo.svg` (full stacked logo),
`images/logo-mark.svg` (icon only), `images/logo-horizontal.svg` / `images/logo-horizontal-dark.svg` (header/footer
lock-ups). Browser icons: `public/favicon.svg` and `public/apple-touch-icon.png` (180×180).

## Deployment (GitHub Pages)

`.github/workflows/deploy.yml` builds and deploys on every push to `master` that touches `portfolio/`.

1. In the repository, go to **Settings → Pages** and set **Source** to **GitHub Actions**.
2. Push to `master` (or run the workflow manually).

The site is served from the root of the custom domain **https://sharayuengineering.in** (set under
**Settings → Pages → Custom domain**; DNS is managed at GoDaddy). The workflow builds with `BASE_PATH=/`
and `VITE_SITE_URL=https://sharayuengineering.in`, which drive asset paths, canonical URLs and the sitemap.
To host elsewhere, override them with the `BASE_PATH` / `SITE_URL` repository variables
(e.g. `BASE_PATH=/sharayu-engineering/` for a `github.io/<repo>` URL).

To reproduce the production build locally:

```powershell
npm run build; npm run preview
```
