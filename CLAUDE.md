# ASUL website (All Saints University Lango, asul.ac.ug)

Next.js 16 (App Router, TS strict, RSC by default) + Payload CMS 3 (same app) + PostgreSQL.
Owner/lead: Preston. Content approver at ASUL: Jasper Otim. The full brief is
`asul-claude-code-master-prompt.md`; this file is the short version. Scope is fixed by a signed
proposal (UGX 2,000,000): anything outside Phase 1 is a change request, flag it to Preston.

## Commands
- `docker compose -f docker-compose.dev.yml up -d` then `pnpm dev` (needs `.env` from `.env.example`)
- `pnpm lint` · `pnpm typecheck` · `pnpm test` (vitest, `tests/int`) · `pnpm build`
- `pnpm generate:importmap` and `pnpm generate:types` after changing Payload config/collections
- `pnpm migrate` (apply migrations) · `pnpm seed` (SAMPLE content, all `isSample`/unverified) · after schema changes: `pnpm payload migrate:create <name>` then change its first line to `import type` for `MigrateUpArgs, MigrateDownArgs`
- `pnpm guard` runs before every build; `ASUL_ENV=production` makes it fail on unverified facts, placeholder images, sample data and manifest placeholders/missing alt. `pnpm content-report` writes `content-report.md` for Jasper Otim
- `pnpm budget` brotli JS/font budget on the built pages (JS <= 130 KB brotli, the way Cloudflare serves it); stop and tell Preston before exceeding it
- `pnpm lhci` Lighthouse CI (budgets in `lighthouserc.cjs`)
- Production shape: `docker-compose.yml` (app, postgres, caddy), see `deploy/README.md`

## Structure
- `src/app/(frontend)` public site · `src/app/(payload)` Payload admin/API (generated, don't edit)
- `src/components/layout` TopBar, Header (+ client `NavMenu`), Footer, WhatsAppButton, Logo
- `src/lib/tokens.ts` the ONE place for colours/layout tokens (CSS vars injected from it)
- `src/lib/levels.ts` official level order · `src/lib/content.ts` cached reads from Payload (`getSite`, `getFaculties`, `getCampuses`, `getProgrammeIndex`); `src/lib/site.ts` types/defaults
- `src/media.json` image-engine manifest · `public/media` generated variants (gitignored, 242 MB); `preview-media/` is the committed 28 MB subset (9 placeholder photos) copied in by `pnpm build` when `USE_MOCK_DATA=true`
- `vendor/image-engine-0.1.0.tgz` Preston's shared image package
- `reference/` the reference pack (gitignored): demo site wins over design canvas

## Rules (non-negotiable)
- White backgrounds only. Green/purple/orange are accents. No cream/sage/lavender fills, no dark mode,
  no dark hero. Orange `#F28C28` is never body text (use `--orange-text`). Text must pass WCAG 4.5:1.
- Figtree only (next/font), weights 400-800. No serif.
- Level order everywhere: Masters, Postgraduate, Bachelor's, Diploma, Certificate.
- Motion: opacity/transform only, 150-300 ms, off under `prefers-reduced-motion`.
- No Tailwind, CSS-in-JS, UI kit, animation lib, carousel/slider, chat widget, push script.
- Images: image-engine only (`<Picture manifest image slot>`); `images.unoptimized`; never originals in git.
  All 82 photos are marked `approved` in `src/media.json` (ASUL approved publication, confirmed by Preston 2026-12-23). Originals go in the gitignored `media-originals/`, then `pnpm media:build` generates the variants.
- Client components only for menus, finder filter, form, WhatsApp bubble.
- Unverified facts (phones, fees, dates, names) carry `verified:false`; production builds must fail on
  unverified values or placeholder images (`pnpm guard`).
- Budgets (mobile Slow 4G): page <= 500 KB (home 700), JS <= 130 KB compressed, fonts <= 70 KB,
  LCP <= 2.5 s, CLS < 0.1, Lighthouse perf >= 90.
- Never change DNS, renew/cancel hosting, touch production data or email real ASUL addresses without asking Preston.
- Feature branches + PRs; don't push to `main`. Run things and show output before claiming they work.

## Content model notes
- Collections/globals in `src/collections`, `src/globals`; verified-fact helper `fact()` in `src/fields/verified.ts`.
- Images in content are image-engine asset ids (`assetImageField`); Payload `media` is Phase 2 staff uploads (needs `publicationApproved`).
- `src/lib/image-engine-payload.ts` is a local fixed copy of the package's afterChange adapter (alt-edit deadlock); remove once image-engine is patched.
- Phase 2 collections (news, events, media) are hidden unless `FEATURE_PHASE2=true`.
- `/programmes` is static: filters live in the URL and run client-side over `getProgrammeIndex()`.
- Docker/production builds need a reachable DATABASE_URL (pages are built from Payload).
