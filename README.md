# bronsonavila.dev

Source for my personal site, [bronsonavila.dev](https://www.bronsonavila.dev).

## Stack

- Next.js 15 (App Router) with a static export: `pnpm build` writes plain files to `out/`
- React 19
- TypeScript
- Tailwind CSS 4

## Commands

Requires Node.js and `pnpm`.

```bash
pnpm install       # install dependencies
pnpm dev           # dev server at http://localhost:3000
pnpm build         # static export to out/
pnpm lint          # ESLint
pnpm format:check  # Prettier check (pnpm format writes the fixes)
```

## Content

- `src/content/*.ts` holds typed data: `site.ts` (name, intro, contact), `experience.ts`, `projects.ts` and
  `galleries.meta.ts`. The types are in `src/content/types.ts`.
- `src/content/galleries.generated.ts` is a hand-maintained manifest of every gallery photo and project
  screenshot, with captions, alt text, dimensions and blur placeholders.

## Photos

- Gallery photos are local WebP files under `public/galleries/<slug>/`, at widths of 960 and 1920 pixels.
- Project screenshots are local WebP files under `public/projects/`.
- To add a photo, add the WebP files and its manifest entry to `galleries.generated.ts` together, then run the
  offline check:

```bash
node scripts/verify-galleries.mjs
```

The check verifies the manifest against the files and needs no network access.

## Deployment

The static export is served by Vercel. Response headers are in `vercel.json`.
