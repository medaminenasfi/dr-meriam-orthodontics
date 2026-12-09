# Test Report

**Date:** 2026-12-09 · **Environment:** Windows 11, Node 24.19, Angular CLI 19, Chrome 159 (headless), Playwright 1.65.2 / Chromium
**Builds under test:** `dist/dr-meriam-website` (production) and `dist/demo` (portfolio demo), each served as static files with SPA fallback (`scripts/serve-dist.mjs`)

## Summary
| Suite | Result |
|---|---|
| Production build (`ng build`) | ✅ Passed, no warnings. Initial 521 kB raw / **110 kB transferred** (was 578 / 117 kB) |
| Demo build (`npm run build:demo`) | ✅ Passed. `_redirects`, `_headers` (noindex), `robots.txt` generated |
| Unit tests (Karma + Jasmine, ChromeHeadless) | ✅ **38 / 38 passed** |
| End-to-end (Playwright) | ✅ **80 passed, 0 failed, 4 skipped by design** (84 total) |
| Accessibility (axe-core, WCAG 2.0/2.1 A & AA) | ✅ 0 serious or critical violations on 9 pages, desktop and mobile |
| Responsive (no horizontal overflow) | ✅ 320, 390, 768, 1024 and 1920 px × 8 pages |
| Screenshots | ✅ 52 PNGs, dimensions checked by script and reviewed visually |
| Video | ✅ MP4 H.264 1920×1080 at 30 fps, 73.2 s, decoded end to end with no errors |

The 4 skips are the intended device scoping: mobile-menu tests on desktop (×3) and the keyboard skip-link test on mobile (×1).

## Unit tests (38)
| Area | Tests | What is verified |
|---|---|---|
| Validators | 8 | Tunisian phone formats (valid and invalid), local ISO date, past and malformed dates |
| LanguageService | 8 | Translation lookup and missing-key fallback, arrays, AR switch (RTL, `lang`, persistence), stored language restore, failed load, single init, `pick()` fallback |
| WhatsappService | 6 | Localized FR/AR/EN messages, empty-message omission, URL encoding, `window.open` in production, simulated notice in the demo |
| AppointmentService | 4 | Outcomes `sent` / `not-configured` / `error` (including thrown errors) / `simulated` (no email call) |
| I18nTitleStrategy | 2 | Title format, re-translation on language change |
| AppointmentComponent | 8 | Required errors and ARIA wiring, focus on first invalid field, phone error, date `min`, **"sent" only when actually sent (regression for B1)**, WhatsApp hand-off, error + retry keeps values, reset |
| Navbar | 3 | Route → active link mapping, including `/rendez-vous` and unknown pages |

**Coverage:** statements 73.7 % · branches 64.9 % · functions 75 % · lines 72.9 %.
Presentational sections are covered by the end-to-end tests rather than unit tests.

## End-to-end tests (Playwright)
Projects: **desktop** (1440×900) and **mobile** (Pixel 7, 390×844) against production, and **demo** against the demo build.

| Spec | Scenarios |
|---|---|
| `navigation` | Every route renders with its translated title, no raw i18n keys and no JS errors. 404 page and its way back. `aria-current`. Skip link focuses `<main>`. Mobile menu is `inert` when closed, opens and closes after navigating, closes on Escape. No duplicate mobile CTA on `/rendez-vous`. |
| `i18n` | FR → AR (RTL, `lang`, translated title) → reload persists → EN. Language menu closes on Escape and outside click. |
| `appointment` | Validation and focus. Full request → honest "last step" state → WhatsApp URL carries name, treatment and message (`window.open` stubbed; the clinic is never contacted). Reset. Past date refused. |
| `features` | Lightbox: modal, focus on close button, arrow browsing, Escape, focus restored. Before/after slider via keyboard and pointer. FAQ accordion. Contact links and map title. |
| `quality` | axe scan of 9 pages. Overflow at 5 widths. Meta description, canonical per route, JSON-LD. Lazy chunks. |
| `demo` | Badge and info dialog. `noindex`, no canonical. Simulated submission with **zero requests** to EmailJS or wa.me. Tel/WhatsApp links show a notice and stay on the page. Illustrative-images label. |

## Defects found and fixed during testing
| Found by | Defect | Fix |
|---|---|---|
| axe | Grey text (`text-ink/50`, `/55`, `/60`) at 3.1–4.2:1 contrast | Raised to ≥ 65 % opacity (≥ 4.88:1 on cream, 4.98:1 on white) |
| axe | White text on WhatsApp green `#1faa55` at 3.0:1 | Darker green `#0e7c3e` (5.29:1) |
| axe | Language button name did not contain its visible "FR" (WCAG 2.5.3) | Name now starts with the visible code |
| axe | Decorative case numbers in `brand-300` on white | `brand-600` + `aria-hidden` |
| Visual review | On mobile, three floating buttons covered form errors | Duplicate pills hidden on small screens and on `/rendez-vous` |
| Visual review | Hero alt text described a "reception area" but the image shows the doctor | Alt text corrected in 3 languages |
| Visual review | RTL: the "before" label sat over the "after" image | Physical positioning for the comparison widget |

Bugs from the audit (B1–B8) are documented in [PROGRESS_REPORT.md](PROGRESS_REPORT.md). Regression tests cover B1, B2, B5 and B6.

## Not covered / limitations
- Browsers: Chromium only (desktop and mobile emulation). Firefox, Safari/WebKit and real iOS/Android devices were not tested.
- EmailJS delivery was not tested end to end: no account is configured. The `sent` path is covered by unit tests with a mocked service.
- No Lighthouse audit or load testing. Performance was checked through bundle size and a load-time sanity bound.
- Content accuracy (medical text, before/after images) is outside automated testing. See the known content limitations in PROJECT_OVERVIEW.md.

## How to reproduce
```bash
cd dr-meriam-website
npm ci
npx playwright install chromium
npm run build && npm run build:demo
npm run test:ci          # unit tests + coverage (coverage/ folder)
npm run e2e              # HTML report: test-results/e2e-report
```
