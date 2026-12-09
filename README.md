# bronsonavila.dev

Source for my personal site, [bronsonavila.dev](https://bronsonavila.dev).

## Stack

- Next.js 15 (App Router) and React 19
- TypeScript
- Tailwind CSS 4
- MDX for case studies

## Commands

Requires Node.js and `pnpm`.

```bash
pnpm install       # install dependencies
pnpm dev           # dev server at http://localhost:3000
pnpm build         # production build
pnpm lint          # ESLint
pnpm format:check  # Prettier check (pnpm format writes the fixes)
```

## Content

All content is in the repo. There is no CMS at runtime.

- `src/content/*.ts` holds typed data: `site.ts` (name, intro, contact), `experience.ts`, `projects.ts` and
  `galleries.meta.ts`. The types are in `src/content/types.ts`.
- `src/content/case-studies/*.mdx` holds the case studies.

### Add a case study

1. Write `src/content/case-studies/<slug>.mdx`. The file has no front matter. It can use the `Placeholder`, `Decision`,
   `CitationFlow` and `Pipeline` components registered in `src/app/work/[slug]/page.tsx`.
2. Add an entry with the same `slug` to `src/content/case-studies/index.ts` (title, summary, role, period, stack,
   published). `src/lib/case-studies.ts` reads the MDX file by that slug.
3. The page builds at `/work/<slug>` and the sitemap lists it. A slug with no entry returns a 404.
4. To link to it from the home page, set `caseStudy: '<slug>'` on a role in `experience.ts`, or
   `links.caseStudy: '/work/<slug>'` on a project in `projects.ts`.

## Gallery photos

The gallery photos are WebP files in `public/galleries/<gallery>/`, at widths of up to 960 and 1920 pixels. They were
exported once from Contentful. `src/content/galleries.generated.ts` lists every file with its caption, alt text, dimensions and blur
placeholder.

Do not edit the generated file by hand. The one-time export script was removed after the move; it is in the git history.
To add photos, add the WebP files and their entries to the generated file together.

## Deployment

Vercel deploys the site from the `master` branch.
