# AGENTS.md

Personal portfolio site: Next.js 16 (App Router, Turbopack, Cache Components), React 19,
Tailwind, mostly static pages. No backend, no database, no API routes of its own.

## Try it

```bash
pnpm install --config.strict-dep-builds=false   # see note below
pnpm dev                                        # http://localhost:3000, ready in ~1s
# or
pnpm build                                      # 9 static pages, ~1s
pnpm start
```

- Node 20+; tried with Node 26 and pnpm 12.30.1.
- Pages: `/`, `/work`, `/about`, `/experience`, `/gallery`. The `opengraph-image` routes are
  the only dynamic ones (`ƒ`); everything else is prerendered.
- `pnpm lint` runs eslint.

### pnpm 12 and build scripts

`pnpm install` on pnpm 12 exits with `ERR_PNPM_IGNORED_BUILDS` (`@vercel/speed-insights`,
`sharp`, `unrs-resolver` have install scripts). Pass `--config.strict-dep-builds=false`, or
run `pnpm approve-builds` once. The site dev/build runs fine without those scripts.

## What it needs

- Network from the sandbox:
  - `registry.npmjs.org` for install.
  - `5cjexcwufz95alg5.public.blob.vercel-storage.com` for every photo and headshot (work grid,
    gallery, about, page metadata). Allowed in `next.config.mjs` `images.remotePatterns`.
  - Google Fonts (`next/font/google`: Playfair Display, IBM Plex Mono, Caveat) at dev/build time.
- No environment variables. `VERCEL_URL` is only read to set `metadataBase` and falls back to
  `http://localhost:3000`. Nothing needs a key.
- All of the above were reachable from the sandbox on 2026-12-24 (the image blob is
  public, no login).

## What can't be tried here

- Vercel-only pieces: preview/production deployments, `@vercel/analytics` and
  `@vercel/speed-insights` reporting. They only send anything on Vercel.
- The v0.dev → repo sync: changes made in v0.dev land in this repo on their own; a local run
  doesn't cover that.
- If you only need to check production, `https://hawley.tech` answers 200 from the sandbox with
  `curl` or the browser (no login needed). That's the deployed site, not your branch.

## Quirks worth knowing

- `next.config.mjs` ignores ESLint and TypeScript errors during builds, and its `eslint` key is
  no longer recognized by Next 16 (prints a warning).
- pnpm warns the `pnpm.overrides` field in `package.json` is no longer read, so the
  `@types/react` pin there has no effect under pnpm 12; also `@typescript` resolves to 5.0.2,
  under Next's recommended 5.1 minimum (warning, build still passes).
- Header/Footer live in `components/layout/`; page copy and work items are hardcoded in
  `app/*/page.tsx`, gallery data in `components/draggable-photo-gallery.tsx`.
