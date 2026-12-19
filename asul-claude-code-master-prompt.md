# Master prompt: build the All Saints University Lango (ASUL) website

How to use it:

1. Make an empty folder for the repository.
2. Unzip `asul-reference-pack.zip` into it. This creates `reference/`.
3. Copy the full `asul-photos/web/media/` and `asul-photos/originals/` folders from the project files into `reference/asul-photos/`. They are about 470 MB, so they aren't in the zip.
4. Open Claude Code in that folder and paste everything below the line.

---

You are the lead engineer building the production website for **All Saints University Lango (ASUL)**, a university at Canon Lawrence Campus, Boroboro, Lira City, Uganda. The domain is asul.ac.ug. I am Preston, the developer and technical lead. You work in this repository and report to me. Read this whole brief before writing code. Then reply with a short plan and the questions you can't answer from these files. After that, work milestone by milestone (section 14).

## 1. Goal and standard

- Make the best university website in Lira: fast on cheap Android phones over MTN or Airtel, clear for prospective students and their families, and easy for staff to update later.
- ASUL has no working site today: asul.ac.ug shows a hosting "Account Suspended" page. The local rival is Lira University (WordPress with Elementor: cluttered, slow, broken links). The regional benchmark is Gulu University. Our edge:
  - Every programme on one page with its duration, entry requirements, fees, intake and Apply link.
  - A programme finder that filters without reloading the page.
  - Real campus photos.
  - No placeholders or "0 programmes" ever going live.
  - Small pages.
- Phase 1 deliverables are fixed by a signed proposal (section 13). The stack is dynamic so that Phase 2 (staff CMS access, news, events) is an extension, not a rebuild.

## 2. Reference files (in `reference/`)

| File | What it is | How to use it |
|---|---|---|
| `reference/demo-site/index.html` + `img/` | The **approved visual and interaction reference**. A single-file demo ASUL has seen and liked | Match its look, layout, menus, finder, campus filters and the WhatsApp button. Rebuild it properly as components; don't copy its hash routing or inline scripts |
| `reference/design-canvas/*.dc.html` | Claude Design artboards for every template: Main (homepage A), HomeB, About, Programmes, Programme, Admissions, Faculty, Contact, News (Phase 2), Header, Footer, Tokens | Page structure and section order. Where the canvas and the demo differ, **the demo wins** |
| `reference/asul-photos/` | 82 real ASUL photos already processed by the image engine: `web/media/` (AVIF, WebP and JPEG variants), `web/media.json` (manifest), `originals/`, `index.csv` (asset id, folder, alt text), `README.md` | Use these in place of the demo's illustrations. Every image is `status: placeholder` until ASUL approves publication |
| `reference/image-engine-0.1.0.tgz` + `reference/image-engine-README.md` | Preston's reusable Sharp-based image package (CLI, `<Picture>` React component, Next.js loader, Payload adapter) | Install from the tarball. It is the **only** image pipeline (section 7) |
| `reference/ASUL Project Context Summary.md` | Early handover notes | Background only. Where it conflicts with this brief, this brief wins (the earlier gold palette and Fraunces font are gone) |

## 3. Stack (decided)

- **Next.js** (App Router, TypeScript strict, React Server Components by default) with **Payload CMS 3** installed in the same Next.js app, and **PostgreSQL**.
  - Use the current stable versions that Payload officially supports. Check the Payload docs for the Next.js version it pins, and don't pick versions from memory.
- **pnpm**, Node LTS, ESLint and Prettier.
- Styling: CSS Modules, or plain CSS with custom properties generated from `tokens.ts`.
  - No Tailwind runtime, CSS-in-JS runtime or UI kit.
  - No animation library, carousel or slider.
  - No chat widget and no push-notification script.
- Rendering:
  - Pages are statically generated with on-demand revalidation (Payload `afterChange` hooks call `revalidatePath` / `revalidateTag`).
  - Most visits never touch the database.
- Hosting:
  - **Hostinger VPS KVM 2** (2 vCPU, 8 GB RAM), Ubuntu LTS, in a European data centre.
  - Docker Compose with three services: app, postgres and caddy (or nginx).
  - **Cloudflare** in front for DNS, proxy, cache and TLS (Full strict with an origin certificate).
  - The domain is registered at UG Registry, with its nameservers pointed at Cloudflare.

## 4. Brand and design system (non-negotiable; client feedback up to 18 Dec 2026)

**Colours.** White backgrounds everywhere. Green, purple and orange are accents. There is no cream, beige, sage or lavender section background, no dark mode (`color-scheme: light` and forced light), and no dark hero.

| Token | Hex | Use |
|---|---|---|
| `--bg` | #FFFFFF | Every page and section background |
| `--green` | #236B45 | Top utility bar, primary buttons, one full green band per page at most, links |
| `--green-deep` | #174B32 | Text on light green tints only |
| `--purple` | #45236A | Crest, headings accent, outline buttons, active nav |
| `--purple-dark` | #2F174A | Headings and the footer background |
| `--orange` | #F28C28 | Apply buttons, rules, focus ring, the one call to action |
| `--orange-dark` | #E0701A | Numerals, small accents |
| `--orange-text` | #9A4A0B | Orange text on white (passes contrast) |
| `--orange-light` | #FFC48A | Orange text on green or purple only |
| `--ink` / `--muted` / `--line` | #24212A / #68636F / #E6E1E9 | Text, secondary text, borders |
| Tints | #F3FAF5 (green hover), #FFEBD8 (orange tag), #EEE6F6 (purple tag), #DDEFE3 (green tag) | Tags and hover only, never section fills |

- These are proposed values until ASUL sends official brand codes. Keep them in **one** tokens file so a change is a single edit.
- Separate white sections with a 1 px `--line` border and card shadows, not tinted fills.
- Text must pass WCAG 4.5:1. Orange `#F28C28` on white is for fills and rules, never body text.

**Typography.** **Figtree only**, the same as the reference site ASUL pointed to.
- Load it with `next/font/google` (self-hosted, Latin subset) at weights 400, 500, 600, 700 and 800.
- Headings use weight 800 with letter-spacing -0.02em. Body text is 17 px on desktop and 16 px on mobile, with line height 1.6.
- No serif font.

**Logo.** Use the ASUL crest **without the orange ring** (the client asked for the ring to be removed).
- The demo's `img/crest.webp` is a temporary crop. Ask Preston for ASUL's vector logo. Until it arrives, use the crop at 54 to 56 px in the header and footer, with no circular frame or border.
- Motto: "Enlightenment with Godliness".

**Motion.**
- CSS-first. Animate only opacity and transform, for 150 to 300 ms.
- Use a reveal on scroll (CSS scroll timelines where supported) and the View Transitions API between pages.
- Hover lift on cards.
- Turn everything off under `prefers-reduced-motion`.

**Signature components (match the demo).**
- **Top utility bar (green)**:
  - Motto, the main phone `+256 782 003 301`, admissions `+256 779 399 341`, "Canon Lawrence Campus, Boroboro, Lira City" and Contact us.
  - Use `tel:` links.
  - On phones, show the main number and the address only.
  - These numbers came from a public listing and are **unverified** (section 9).
- **Header with dropdown menus**:
  - Nav: Home, About, **Programmes ▾**, **Faculties ▾**, Admissions, News (Phase 2, hidden), Contact. Plus an orange "Apply now" button.
  - The Programmes menu is a mega panel with four parts:
    - By level, in the **official order** (section 5).
    - By faculty.
    - By campus.
    - A purple "Not sure what to study?" box with Apply now and "View all programmes".
  - The Faculties menu shows the four faculties, each with a picture and a one-line summary, plus a purple "Explore faculties" box.
  - On desktop, the menus open on hover and on click. On phones, they open as accordions inside the green slide-down menu.
  - Accessibility: use a `button` with `aria-expanded` and `aria-controls`. Escape closes the menu and returns focus. Clicking outside closes it. A route change closes it.
  - Every dropdown link deep-links to a pre-filtered programmes URL (for example `/programmes?level=masters`).
- **Programme finder** in the homepage hero: Level, Faculty, Campus, Keyword and Search. The results page filters on the client from a small prebuilt JSON index of under 10 KB, with the filters kept in the URL query.
- **Three campuses** section: the main campus (Lira, Boroboro) and two more whose names are pending from ASUL. Programmes can be filtered by campus.
- **WhatsApp button**: it must feel alive.
  - A green gradient pill reading "Chat with admissions / We reply on WhatsApp".
  - An idle nudge every 7 s and a ping ring.
  - An orange dot on the icon.
  - A shine sweep and lift on hover.
  - A greeting bubble after 4 s, with a close button, remembered for the session.
  - It opens a `https://wa.me/<number>?text=<prefilled>` link.
- Footer: purple-dark background, crest, address, P.O. Box 32 Lira, phones, campuses, links.

## 5. Information architecture and content

**Level order (official, from ASUL).** Use this order in every menu, filter, select, list and sort: **Masters → Postgraduate diploma → Bachelor's degree → Diploma → Certificate.** Store it as an ordered enum (`masters`, `postgraduate`, `degree`, `diploma`, `certificate`), and sort programme lists by it, then by name.

**Faculties** (names to confirm): Education; Business and Management; Science and Technology; Theology and Humanities.

**Phase 1 pages and templates.**
- Designed templates:
  - Home.
  - Programmes catalogue, with filters and search.
  - Programme detail, with a facts bar showing level, duration, mode, campus(es), intake and fees, plus an Apply link above the fold on a phone.
  - Admissions: four steps, entry routes, documents, dates and fees as text, and FAQs.
- Flexible page template: About, Faculties (an index and one page per faculty), Governance, Student Services, Fees, Contact (form, WhatsApp card, campuses card, map image linking to Google Maps), Downloads, Gallery (up to 20 photos, thumbnails on the page, full image on tap), Privacy, and a custom 404.
- **Phase 2 (build the collections and templates behind a feature flag, hidden from navigation and the sitemap):** News and announcements, Events, Campus life.

**Limits from the proposal:** up to 25 programmes and 20 gallery photos.

**Redirects:** recover old asul.ac.ug URLs from the Internet Archive and add 301s for them.

## 6. Payload content model

- **Collections:**
  - `programmes`: name, slug, level (enum, ordered), faculty, departments, campuses (many), duration, study modes, intakes, fees (structured, with currency UGX), entry requirements (rich text), overview, outcomes, brochure (download), applyUrl override, and `verified` (see below).
  - `faculties`: name, slug, lead, dean, image, departments.
  - `departments`
  - `campuses`: name, town, address, map link, image, isMain.
  - `pages`: block-based, for the flexible template.
  - `downloads`: a file with its size shown.
  - `gallery`
  - `media` (section 7)
  - `enquiries`
  - Phase 2: `news`, `events`.
- **Globals:** `siteSettings`, holding phones, WhatsApp number and prefilled text, emails, address, P.O. Box, Apply URL, social links, motto and statistics.
- **Verified facts:** every fee, deadline, intake, statistic, phone number and leadership name has `verified: { status: 'unverified'|'verified', by, date }`.
  - Preview builds show a dotted "unverified" marker.
  - **Production builds fail** if a live page uses an unverified value or a placeholder image.
  - Generate a content report (pages, placeholder count, unverified fields) for the content approver, Jasper Otim.
- **Access:**
  - In Phase 1, only the developer admin role can sign in.
  - Define `editor` and `publisher` roles now, but leave them disabled until Phase 2.
  - Protect `/admin` with Cloudflare Access or a WAF rule, plus strong passwords and 2FA if available.
- Seed script: load the demo's sample programmes and faculties as clearly marked **sample** data until ASUL sends the real list. Never present sample data as real.

## 7. Images (use the image engine, nothing else)

- Install `image-engine` from `reference/image-engine-0.1.0.tgz`. Read its README.
- For static and seeded images: run `image-engine build` from `reference/asul-photos/originals` (or reuse the existing `web/media` and `media.json`) into `public/media`, with `src/media.json` as the manifest. Render with `<Picture manifest={media} image="<id>" slot="hero|split|card|portrait|galleryThumb|logo">`.
  - This gives AVIF, then WebP, then JPEG, with srcset and sizes, width and height, a dominant-colour background, and a focal point.
- Set `images.unoptimized` or a custom loader so **Next.js never resizes images at runtime**.
- Serve `/media/*` with `Cache-Control: public, max-age=31536000, immutable`. Keep Cloudflare Polish and Mirage off.
- Recommended homepage banner: `graduation-graduates-under-tents-6913`. Use a portrait crop on phones. The hero is eager with `fetchpriority="high"`, targeting 80 to 120 KB at 390 px.
- Use the `alt` text from `index.csv` as the first draft and improve it where it is weak.
- **All 82 photos are `placeholder` until ASUL approves publication.** Run `image-engine check` in the production build, where it must fail on any placeholder or missing alt text.
- Payload `media` collection: use the engine's Payload adapter (`imageEngineField`, `imageEngineAfterChange`, `imageEngineAfterDelete`), with processing done in the background queue (one image at a time). The adapter has **not** been tested against live Payload. Write an integration test first, and fix the adapter in its own package if needed (tell Preston, since it is shared across his sites).
- Never commit originals to a public repository.

## 8. Contact and email

- WhatsApp: a click-to-chat link only. The WhatsApp Business API is out of scope.
- Enquiry form (name, phone, email, subject, message):
  - Server Action or Route Handler.
  - Zod validation, a honeypot field and per-IP rate limiting (with Cloudflare Turnstile if spam appears).
  - Save each enquiry in Payload.
  - Send it to the admissions inbox through a **transactional email provider** (Resend or Brevo) from an asul.ac.ug address, with SPF, DKIM and DMARC records in Cloudflare.
  - Send the enquirer a copy.
  - Never send mail directly from the VPS.
- Show clear success and error states. The form must work without JavaScript.

## 9. Placeholders and facts we don't have yet

Build against named slots, so that swapping in the real thing is a data change. The following are pending from ASUL. Show them as visible placeholders in preview, and block them in production:
- Official brand colour codes and a vector logo.
- Names, towns and programme lists of the second and third campuses.
- The real programme list (up to 25), with verified fees, intakes and entry requirements.
- The official Apply URL, the WhatsApp number and the enquiry inbox.
- Confirmation of the phone numbers +256 782 003 301 and +256 779 399 341 (taken from uniRank, not from ASUL).
- Leadership names and photos.
- Approval to publish each photo.

## 10. Performance, accessibility and SEO (acceptance criteria)

- **Performance budget** (mobile, Slow 4G), enforced in CI with Lighthouse CI:
  - 500 KB or less per page (homepage 700 KB).
  - **130 KB or less of compressed JavaScript**.
  - Fonts 70 KB or less.
  - LCP 2.5 s or less, CLS below 0.1, INP below 200 ms.
  - Lighthouse mobile performance score of 90 or higher on every template.
- Accessibility: WCAG 2.2 AA.
  - Semantic landmarks, a skip link, visible focus (a 3 px orange ring) and 44 px touch targets.
  - Keyboard-operable menus and filters, and correct labels.
  - Check with axe in Playwright.
- SEO:
  - Per-page titles and descriptions, canonical URLs and Open Graph images.
  - `sitemap.xml` and `robots.txt`.
  - JSON-LD `CollegeOrUniversity`, plus `Course` on programme pages.
  - Search Console and analytics set up in **university-owned** accounts.
  - Use privacy-friendly analytics (Cloudflare Web Analytics or self-hosted Plausible), so no cookie banner is needed.
- Privacy page that follows Uganda's Data Protection and Privacy Act 2019 (explain what the form and analytics collect).
- Test on a real low-end Android phone and in throttled Chrome at 390 px.

## 11. Deployment and operations

- Infrastructure as code in the repository:
  - `docker-compose.yml` and `Caddyfile` (or nginx config).
  - `.env.example` with no secrets.
  - A `deploy/` README.
- Server hardening:
  - A non-root deploy user and SSH keys only.
  - `ufw` allowing only 22, 80 and 443 (443 limited to Cloudflare IPs if practical).
  - `fail2ban` and unattended security upgrades.
- Backups:
  - A nightly `pg_dump` and a media sync off the server, to Cloudflare R2 or Backblaze B2, kept for 14 days.
  - A **tested restore** that you document.
- Uptime monitoring and log rotation.
- CI (GitHub Actions): lint, type check, unit tests, Playwright smoke and accessibility tests, Lighthouse budget, link check, `image-engine check`, and the production fact and placeholder guard.
- Staging deploys automatically. Production deploys only from a tag.
- **Never change DNS, renew or cancel hosting, touch production data or send email to real ASUL addresses without asking Preston first.**

## 12. Engineering rules

- Small, reviewable commits on feature branches. Open pull requests; don't push to `main`.
- Server Components by default. Use client components only for the menus, the finder filter, the form and the WhatsApp bubble.
- No secrets in the repository. Keep a `.env.example`.
- Write a `CLAUDE.md` for this repository covering the commands, structure and the rules in this brief.
- Keep the home page free of any carousel, slider or auto-playing media.
- Before claiming something works, run it and show the output. If a test fails, say so.

## 13. Scope guard (signed proposal, UGX 2,000,000)

- **Included in Phase 1:** the four designed templates plus the flexible template pages listed above, up to 25 programmes, up to 20 gallery photos, two revision rounds per design stage, the SEO, analytics and redirect basics, HTTPS, a tested backup, two staff walkthroughs, a content guide, an account list, and 30 days of fixes plus 5 small content updates.
- **Excluded:**
  - Staff CMS access, news, announcements and events (Phase 2; built but hidden).
  - E-learning, e-library, portals, online applications and payments, and email hosting.
  - Photography and maintenance.
- If a request falls outside this scope, flag it to Preston as a change request instead of building it.

## 14. Milestones (about 6 weeks)

1. **Foundations:**
   - Repository, Next.js + Payload + Postgres in Docker locally, tokens, fonts and the layout shell (top bar, header with dropdowns, footer, WhatsApp button).
   - CI with the budget checks.
2. **Content model and seed:** collections, globals, verified flags, sample seed data, and the image engine wired in with `media.json`.
3. **Templates:**
   - Home with the finder.
   - The programmes catalogue with URL filters, and programme detail.
   - Admissions, the faculties index and faculty page, contact with email, and the flexible pages.
   - Gallery, 404 and privacy.
4. **Quality:** the performance budget per template, the WCAG review, real-phone testing, SEO, redirects and the backup restore test.
5. **Staging on the KVM 2** behind Cloudflare, plus a preview link for ASUL with a content report.
6. **Swap and launch** (only after Preston's go-ahead): approved assets, zero placeholders or unverified facts, a production deploy, and handover documentation (content guide and account list).

At the end of each milestone, give a short report: what is done, the measured budget numbers, what is blocked on ASUL, and the next step.
