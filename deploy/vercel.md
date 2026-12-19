# Staging on Vercel (UI-only preview, no database)

Vercel shows the UI from a committed SAMPLE snapshot (`src/mock/data.json`), so it needs no Postgres.
The KVM 2 plan in `docker-compose.yml` stays for later. Nothing here changes DNS; use the `*.vercel.app` URL.

## Vercel project settings
Environment variables (no DATABASE_URL needed):
- `USE_MOCK_DATA=true`  serves the snapshot; the build skips `pnpm guard`; the contact form saves/sends nothing
- `ASUL_ENV=staging`    keeps the site `noindex` with `Disallow: /`
- `PAYLOAD_SECRET`      any long random string (Payload config requires it)
- `NEXT_PUBLIC_SITE_URL` the vercel.app URL
- `MEDIA_ORIGIN`        where `public/media/*` is uploaded (see below)
Keep Deployment Protection (Vercel Authentication) ON so only invited people can open it.

## Photos (242 MB, gitignored, never in git)
Upload `public/media` once to a public bucket or Vercel Blob so files sit at `<MEDIA_ORIGIN>/media/<file>`,
then set `MEDIA_ORIGIN`; `next.config.ts` proxies `/media/*` there. Without it, pages render but photos 404.
Photos stay `placeholder` until ASUL approves publication.

## Refreshing the snapshot
After `pnpm seed` (or content edits) on the dev DB: `pnpm mock:dump`, commit `src/mock/data.json`.
It must only ever contain sample content.

## Differences from the real site
- Admin (`/admin`) and `/api` do not work without a database; the contact form does not save or email.
- Real launch needs Postgres (KVM 2 or a managed DB), `USE_MOCK_DATA` unset and `ASUL_ENV=production`.
