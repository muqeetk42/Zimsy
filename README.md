# Zimsy

Handmade gifts from Goa — For Life’s Little Extras.

## Development

Requires Node.js 20.9 or later and npm.

```sh
npm ci
npm run dev
```

Open http://localhost:3000. The development server supports hot reload.

```sh
npm run typecheck
npm run build
```

The production build exports a static site to `out/`. To preview the static export locally, run `py -m http.server 8000 --directory out` on Windows or `python -m http.server 8000 --directory out` on other systems.

## Structure

- `app/` — Next.js App Router pages, metadata and global styles.
- `components/` — reusable header, hero, collection and dialog components.
- `lib/catalog.ts` — illustrative collection data.
- `public/images/` — placeholder product and craft photography.
- `public/fonts/` — Bodoni Moda, with SIL Open Font License.

## Design

Sage `#9CAF88`, off-white `#F7F5EF`, olive `#34432D` and Bodoni Moda.

Phase 2 introduces Next.js, React, TypeScript and Tailwind CSS. Phase 3 introduces a more compact asymmetric hero, curved panel cutouts, category navigation and mobile layouts. Existing saved favourites are persisted locally.

Product photography is AI-generated and illustrative. Full spatial browsing, actual product inventory, backend, and checkout remain future work.

## Collaboration

Pull the latest `main` before editing. The repository contains the portable application. The private ChatGPT Sites deployment is published separately from the same frontend.
