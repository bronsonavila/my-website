# Site decisions

The owner's standing decisions for bronsonavila.dev. Reviewers should not flag these as defects.

- Dark mode only. There is no light theme and no theme toggle (ca20fa9).
- No email address is shown. The contact form replaces it (1756bc2).
- The availability line is the current one in `src/content/site.ts` (2a64527).
- The canonical address is https://www.bronsonavila.dev. Vercel redirects the apex domain to www.
- No mention of the Hawaii State Bar Association (HSBA) on any HTML page or in metadata. The resume PDF lists it on
  purpose.
- Klarity stays one role on the site: "Senior Software Engineer 2022–2025". The resume splits it in two; that is fine.
- Not in search engines (owner, 2026-12-10): every page and the resume PDF send `noindex, nofollow` (meta tag and `X-Robots-Tag` header). Crawling stays allowed in robots.txt, so search engines can read the noindex and LinkedIn link cards still work. No sitemap.
- The phone number stays in the resume PDF.
- No accessibility selling in the copy. Basic good practice stays silent in the code.
- Check phone layouts at 360 px wide (360x800).
- Static export; Next.js is a build tool only. `next build` writes `out/`, and response headers live in `vercel.json`.
- Deploying means merging to `master`, and only with the owner's OK.
