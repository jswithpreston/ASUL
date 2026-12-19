# Deploy notes (milestone 1 stub)

Local dev: `docker compose -f docker-compose.dev.yml up -d` then `pnpm dev`.

Production shape (staging and live): `docker-compose.yml` runs app + postgres + caddy on the
Hostinger KVM 2 behind Cloudflare (Full strict, origin certificate in `deploy/certs/`).
Server hardening, backups and restore test are written in milestone 4 and 5.
Never change DNS, renew/cancel hosting or touch production data without asking Preston.
