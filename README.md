Owns [Zoto](https://zoto.dev). ⭐️

## Current Projects

### Products

- **[Zoto Finance](https://finance.zoto.dev)** — Finance Management Tool

### Everything Else

- **[Data Grid](https://github.com/zotodev/zoto-data-grid)** — Data Grid with server side operations

## This repository: zoto.dev

The zoto.dev homepage — a Next.js (App Router) site that lists every Zoto app. Pages are server components and are prerendered to static HTML at build time, so search engines get the full content without running JavaScript. Styling follows ZotoBook's marketing pages: the same tokens (`app/globals.css`), Poppins and Geist Mono, light or dark from the system setting, with a theme toggle that remembers a choice.

```bash
npm install
npm run dev     # http://localhost:3000
npm run build && npm start
```

- **Add an app:** append an entry to `apps` in `lib/site.ts`; the cards and JSON-LD update from it.
- **Nav links:** `site.nav` in `lib/site.ts`.
- **SEO:** metadata in `app/layout.tsx`, JSON-LD (`WebSite`, `Organization`, `ItemList` of `SoftwareApplication`) in `app/page.tsx`, plus `sitemap.xml`, `robots.txt`, an Open Graph image and favicon from `app/`.
