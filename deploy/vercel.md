# Staging on Vercel (before the KVM 2)

Staging is a Vercel project fed by a hosted Postgres. The KVM 2 plan in `docker-compose.yml` stays for later.
Nothing here changes DNS. Use the `*.vercel.app` URL until Preston decides otherwise.

## One-time setup (needs Preston's Vercel account)
1. Create the Vercel project from the GitHub repo (branch `feat/m3-templates` until M3/M4 reach `main`).
2. Add a Postgres from the Vercel Marketplace (e.g. Neon). Copy its pooled connection string to `DATABASE_URL`.
   This must be a NEW staging database. Never point staging at production data.
3. Environment variables (Preview and Production scopes of the staging project):
   `DATABASE_URL`, `PAYLOAD_SECRET` (long random), `NEXT_PUBLIC_SITE_URL` (the vercel.app URL), `ASUL_ENV=staging`,
   `MEDIA_ORIGIN` (see below). Leave the three email variables empty.
4. Keep Deployment Protection (Vercel Authentication) ON so only people Preston invites can open the preview.
5. Run the schema and sample content ONCE against the staging DB, from a laptop:
   `DATABASE_URL=<staging url> pnpm migrate && DATABASE_URL=<staging url> pnpm seed`
   Pages are built from Payload, so this must happen before the first Vercel build.

## Media (242 MB, gitignored, never in git)
`public/media` is too big for a deploy. Upload it once to a public bucket or Vercel Blob so the files end up at
`<MEDIA_ORIGIN>/media/<file>`, then set `MEDIA_ORIGIN`. `next.config.ts` proxies `/media/*` there.
Photos stay `placeholder` until ASUL approves publication, so the staging site is private by protection, not by obscurity.

## Known differences from the KVM 2
- Contact form rate limit is per serverless instance, so it is weaker. Cloudflare rules or Vercel Firewall should add a real limit before launch.
- No persistent disk: Phase 2 uploads (Payload `media`) need object storage before `FEATURE_PHASE2` is turned on.
- No email until Preston approves the provider and inbox (enquiries are only saved; check the admin list).
