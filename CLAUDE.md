# ASUL website (All Saints University Lango, asul.ac.ug)

Next.js 16 (App Router, TS strict, RSC by default) + Payload CMS 3 (same app) + PostgreSQL.
Owner/lead: Preston. Content approver at ASUL: Jasper Otim. The full brief is
`asul-claude-code-master-prompt.md`; this file is the short version. Scope is fixed by a signed
proposal (UGX 2,000,000): anything outside Phase 1 is a change request, flag it to Preston.

## Commands
- `docker compose -f docker-compose.dev.yml up -d` then `pnpm dev` (needs `.env` from `.env.example`)
- `pnpm lint` · `pnpm typecheck` · `pnpm test` (vitest, `tests/int`) · `pnpm build`
- `pnpm generate:importmap` and `pnpm generate:types` after changing Payload config/collections
- `pnpm media:check` (image-engine check: fails on placeholder or missing alt; production build must run it)
- `pnpm lhci` Lighthouse CI (budgets in `lighthouserc.cjs`)
- Production shape: `docker-compose.yml` (app, postgres, caddy), see `deploy/README.md`

## Structure
- `src/app/(frontend)` public site · `src/app/(payload)` Payload admin/API (generated, don't edit)
- `src/components/layout` TopBar, Header (+ client `NavMenu`), Footer, WhatsAppButton, Logo
- `src/lib/tokens.ts` the ONE place for colours/layout tokens (CSS vars injected from it)
- `src/lib/levels.ts` official level order · `src/lib/site.ts` settings (moves to Payload global in M2)
- `src/media.json` image-engine manifest · `public/media` generated variants (gitignored, 242 MB)
- `vendor/image-engine-0.1.0.tgz` Preston's shared image package
- `reference/` the reference pack (gitignored): demo site wins over design canvas

## Rules (non-negotiable)
- White backgrounds only. Green/purple/orange are accents. No cream/sage/lavender fills, no dark mode,
  no dark hero. Orange `#F28C28` is never body text (use `--orange-text`). Text must pass WCAG 4.5:1.
- Figtree only (next/font), weights 400-800. No serif.
- Level order everywhere: Masters, Postgraduate diploma, Bachelor's degree, Diploma, Certificate.
- Motion: opacity/transform only, 150-300 ms, off under `prefers-reduced-motion`.
- No Tailwind, CSS-in-JS, UI kit, animation lib, carousel/slider, chat widget, push script.
- Images: image-engine only (`<Picture manifest image slot>`); `images.unoptimized`; never originals in git.
  All 82 photos are `placeholder` until ASUL approves publication.
- Client components only for menus, finder filter, form, WhatsApp bubble.
- Unverified facts (phones, fees, dates, names) carry `verified:false`; production builds must fail on
  unverified values or placeholder images (guard arrives in M2).
- Budgets (mobile Slow 4G): page <= 500 KB (home 700), JS <= 130 KB compressed, fonts <= 70 KB,
  LCP <= 2.5 s, CLS < 0.1, Lighthouse perf >= 90.
- Never change DNS, renew/cancel hosting, touch production data or email real ASUL addresses without asking Preston.
- Feature branches + PRs; don't push to `main`. Run things and show output before claiming they work.
