# Progress Report — Dr. Meriam Nasfi Bahri Orthodontics Website

| Phase | Status | Date |
|---|---|---|
| 1. Audit & plan | ✅ Approved | 2026-12-09 |
| 2. Complete & improve | ✅ Done (uncommitted, for review) | 2026-12-09 |
| 3. Testing | ✅ 38 unit + 80/80 e2e passing, axe clean | 2026-12-09 |
| 4. Portfolio demo | ✅ Built and tested locally · ⏸ **deploy awaiting approval** | 2026-12-09 |
| 5. Screenshots | ✅ 52 verified (desktop, tablet, mobile) | 2026-12-09 |
| 6. Video | ✅ 73 s MP4 1080p, verified | 2026-12-09 |
| 7. Documentation | ✅ README, overview, features, architecture, test report, deployment | 2026-12-09 |
| 8. Portfolio package | ✅ Content + JSON ready · ⏸ integration into the portfolio repo needs its source | 2026-12-09 |

### Decisions (owner, 2026-12-09)
- Demo keeps the real clinic branding (client permission confirmed by owner). Phone, WhatsApp and email actions are **simulated** in the demo build, and the demo is `noindex`.
- No dashboard is invented. Screenshots cover the real pages and workflows.
- Portfolio integration: a content package for `mohamedamine-dev.onrender.com`, with no direct edits to that site.
- Changes stay **uncommitted** for owner review. Nothing is deployed without approval.

---

## Phase 1 — Audit (2026-12-09)

### What the application is
A multilingual (FR / AR-RTL / EN) single-page website for an orthodontic clinic in Gabès, Tunisia.
Angular 19 (standalone components, signals), Tailwind CSS 3, Lucide icons, EmailJS (not configured), deployed on Render (`dr-meriam-nasfi.onrender.com`).
It has 8 routes: Home, Results (before/after), Treatments, Clear aligners, Clinic gallery, Contact (map), Appointment request, FAQ.
There is no backend: appointment requests go through EmailJS (when configured) or a pre-filled WhatsApp message.

### Baseline checks
- `ng build` (production): ✅ passes, no warnings. Initial bundle 578 kB raw / 117 kB transferred. All routes are loaded eagerly.
- Tests: ❌ **none** (Karma is configured, but there are 0 spec files and no e2e tests).
- i18n key parity FR/EN/AR: ✅ identical key sets.
- Uncommitted work: a new "Trust" section is staged (trust component + i18n strings). It builds and is kept.

### Bugs found
| # | Severity | Issue | Where |
|---|---|---|---|
| B1 | High | With EmailJS unset (the current production state), submitting the form shows **"Demande envoyée" (request sent)** although nothing was sent. The user still has to finish the request on WhatsApp. | `appointment.component.ts`, i18n `appointment.successTitle` |
| B2 | High | When i18n loads, `LanguageService.updateMeta()` overwrites the per-route `<title>` with `meta.title`. Route titles are also French only. | `language.service.ts`, `app.routes.ts` |
| B3 | Medium | Raw translation keys (`hero.title`…) flash before the JSON loads. The `ready` signal exists but nothing uses it. | `language.service.ts` |
| B4 | Medium | The staged change `i18n/${lang}.json?v=${Date.now()}` disables HTTP caching on every page load. | `language.service.ts` |
| B5 | Medium | The navbar active state is not updated on `/rendez-vous`, so the previous link stays highlighted. The home scroll-spy observes section ids that do not exist on the home page. | `navbar.component.ts` |
| B6 | Medium | The date validator parses `YYYY-MM-DD` as UTC, and `[min]` uses `toISOString()` (UTC), so the result can be off by one day around midnight or west of UTC. | `appointment.component.ts` |
| B7 | Low | `clinicConfig.images.aligners` points to a file that does not exist (`images/treatments/aligners.webp`). `doctor.portrait` is unused. | `clinic.config.ts` |
| B8 | Low | Trust cards carry `data-reveal-delay` without `appReveal` (dead attribute). There is a typo "contension" → "contention". | `trust.component.ts`, `fr.json` |
| B9 | Low | The footer credit links to the old `mohamedamine-dev.onrender.com` instead of `mohamedamine.dev`. | `footer.component.ts` |

### Accessibility weaknesses
- The collapsed mobile menu (`max-h-0`) keeps its links focusable and announced. It needs `inert` or `hidden`.
- Gallery lightbox: focus is not moved into the dialog, not trapped and not restored when it closes.
- Only Home has a `<main>` landmark. There is no skip link.
- Some `alt` texts are hard-coded in French (hero, doctor, aligners images). They don't follow the language.
- The before/after slider's arrow keys are not mirrored in RTL.
- The language menu is missing `menu`/`menuitemradio` semantics.

### Architecture / quality
- All 8 pages are eagerly imported, so lazy loading would cut the initial bundle.
- Gallery images and paths live inside translation files. They should be in `clinic.config.ts`, with only the text in i18n.
- Doctor name, profession and address are picked per component with `lang() === 'ar' ? … : …`, duplicated 6×. This should become one helper.
- SEO: the canonical URL is static for every route, the sitemap lists only `/`, and the unknown-route fallback silently redirects home.
- Repo hygiene: the root `README.md` is UTF-16 encoded. Three stray images sit at the repo root. Commit messages are not descriptive.

### UI/UX
The visual design is already polished (consistent brand palette, typography, motion, RTL support). Improvements are targeted:
- an honest appointment flow (B1), with a clear WhatsApp hand-off step
- a loading state instead of key flashes (B3)
- a real 404 page
- a `prefers-reduced-motion`-safe hero
- checks at small widths (320–390 px) for overflow of the floating actions over content

---

## Phase 2–8 — Work log (2026-12-09)

### Bugs fixed
| # | Fix |
|---|---|
| B1 | Four explicit submit outcomes. Without EmailJS, the result reads "Last step: send it on WhatsApp", not "Request sent". |
| B2 | `I18nTitleStrategy`: route titles are i18n keys, translated and re-applied on language change. The canonical URL follows the route. |
| B3 | Translations are preloaded with `provideAppInitializer`, so raw keys no longer flash. |
| B4 | Removed `?v=Date.now()`. `/i18n/*` is served with `Cache-Control: no-cache` (ETag revalidation). |
| B5 | Route-based active link via `activeLinkFor()`. The broken scroll-spy was removed, and `/rendez-vous` highlights the CTA. |
| B6 | Validators take the local date. Comparison is on `YYYY-MM-DD` strings, and the picker `min` uses the local date. |
| B7 | Removed the bad `aligners` path. Gallery paths moved from i18n into `clinic.config.ts`. |
| B8 | Trust cards now reveal on scroll. Typo "contension" fixed. |
| B9 | *Not a bug.* `mohamedamine.dev` returns 404, so the footer keeps the working onrender URL. |

### Improvements
- Accessibility:
  - skip link and a single `<main>`
  - `inert` mobile menu, `aria-current="page"`
  - native `<dialog>` lightbox with focus restore and arrow keys
  - form ARIA wiring and focus management
  - translated alt texts
  - RTL-correct before/after labels
  - contrast fixes
- Code quality: localized config plus `lang.pick()` replaced 6 duplicated language ternaries. Validators extracted. `localStorage` access guarded.
- Performance and SEO: lazy routes (initial 578 → 521 kB raw, 117 → 110 kB transferred), translated 404 page, sitemap with all 8 routes, canonical per route.
- Mobile UX: floating actions no longer cover form fields.
- Demo build (`npm run build:demo`):
  - simulated submit, intercepted `tel:` and `wa.me` actions, demo badge and notices
  - illustrative-images label on the results page
  - `noindex`, `_redirects` and `_headers` for Cloudflare Pages

### Tooling added
Karma headless + coverage, Playwright (desktop, mobile and demo projects), axe-core, SPA test server, media scripts. Screenshots were captured with Playwright. The video was recorded with Playwright and encoded with FFmpeg (ffmpeg-static, installed outside the project).

### Open items needing the owner
1. **Deploy the demo** to Cloudflare Pages (commands in DEPLOYMENT.md, needs a Cloudflare login).
2. **Review and commit** the changes (32 modified files plus new files). Nothing has been committed.
3. **Content:** the before/after images are not real cases, and gallery photo #1 is captioned "reception" but shows the doctor in a treatment room. The client should decide.
4. Portfolio site: provide its repository to apply the integration, or wire it in using `docs/portfolio-project.json` (generated locally; `docs/` is not committed).
5. Optional: configure EmailJS for real email delivery. Point `mohamedamine.dev` at the portfolio (it currently returns 404).
