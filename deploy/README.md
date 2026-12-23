# Deploy notes

Local dev: `docker compose -f docker-compose.dev.yml up -d` then `pnpm dev`.

Production shape (staging and live): `docker-compose.yml` runs app + postgres + caddy on the
Hostinger KVM 2 behind Cloudflare (Full strict, origin certificate in `deploy/certs/`).
Server hardening and the staging deploy are milestone 5.
Never change DNS, renew/cancel hosting or touch production data without asking Preston.

## Database changes (run before the new code goes live)

The schema only changes through migrations (`push: false`); nothing applies them automatically on
deploy. CI runs `pnpm migrate` against its own throwaway database, which does not touch staging or live.
Before starting a new build on any real database: back it up (`deploy/backup.sh`), then run
`pnpm migrate` against it. Skipping this makes pages that read the changed tables fail.

Pending for any database created before 2026-12-23: `20261223_134623_download_tracking`
(adds `download_count` and `last_downloaded_at` to `downloads`; existing rows get a count of 0).
The Vercel preview has no database, so it serves sample files without counting.

## Backups and restore test (milestone 4)

- `deploy/backup.sh [dir]` dumps Postgres (custom format) and tars `uploads/`; keeps 14 days
  (`KEEP_DAYS`). Cron it nightly on the server, then copy the folder off the server.
- `deploy/restore-test.sh [dir]` restores the newest dump into a throwaway database
  (`asul_restore_test`) and compares row counts with the live database. It never touches live data.
  Run it after every backup change and once a month. Last local run: passed (programmes 16,
  faculties 4, campuses 3, pages 9, gallery 6, enquiries 0, migrations 2).
- Set `PG_CONTAINER` if the Postgres container is not named `asul-postgres-1`.

## Indexing

`robots.txt` and the `noindex` meta tag are on unless `ASUL_ENV=production`, so staging and previews
never reach search engines.

## Quality checks

- `pnpm test:e2e` (Playwright + axe, keyboard menu, no-JS contact form) against a running server:
  `E2E_BASE_URL=http://localhost:3100 pnpm test:e2e`. Serve with `pnpm start`, not the standalone
  server (it needs `.next/static` copied next to it).
- Docker run without installing Chrome: `docker run --rm --network host -v "$PWD":/work -w /work
  -e E2E_BASE_URL=http://localhost:3100 mcr.microsoft.com/playwright:v1.63.0-noble
  npx --yes playwright test`.
