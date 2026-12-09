# Architecture

## Overview
A client-side Angular 19 application built to static files. There is no server of its own. It uses three external services: EmailJS (optional), WhatsApp click-to-chat (`wa.me`) and a Google Maps embed.

```mermaid
flowchart LR
  subgraph Browser
    A[AppComponent<br/>skip link · navbar · main · footer] --> R[Router<br/>lazy routes]
    R --> P[Feature pages]
    P --> LS[LanguageService<br/>signals]
    P --> AS[AppointmentService]
    AS --> ES[EmailService]
    AS --> DS[DemoService]
    P --> WS[WhatsappService]
    WS --> DS
    T[I18nTitleStrategy] --> LS
  end
  LS -- GET /i18n/{lang}.json --> CDN[(Static host)]
  ES -- optional --> EJ[EmailJS]
  WS -- window.open --> WA[wa.me]
  DS -. demo build: intercepts .-> WS
```

## Folder structure (`dr-meriam-website/src`)
```
app/
  core/
    config/clinic.config.ts     single source of truth: clinic facts, localized {fr, ar, en}, image paths
    models/                     AppointmentRequest, statuses
    services/                   language, appointment, email, whatsapp, demo
    seo/i18n-title.strategy.ts  translated <title> + canonical per route
    validators/                 Tunisian phone, local-date "not in the past"
  features/                     one folder per section; *-page wrappers are the lazy route targets
  layout/                       navbar, footer, floating actions, demo layer
  shared/                       section heading, reveal-on-scroll directive
environments/                   environment.ts / .prod.ts / .demo.ts (demo flag, site URL, EmailJS IDs)
testing/                        test helpers (real translation files for unit tests)
public/i18n/                    fr.json, en.json, ar.json
e2e/                            Playwright specs     media/   screenshot and video scripts
scripts/                        prepare-demo.mjs (static-host files), serve-dist.mjs (SPA test server)
```

## Key decisions
| Decision | Why |
|---|---|
| **Runtime JSON i18n** with a signal-based `LanguageService`, not Angular's compile-time i18n | One build serves three languages with instant switching. Arabic switches direction without a reload. |
| **Translations preloaded in an app initializer** | Avoids a flash of raw keys and keeps components simple (synchronous `t()`). |
| **Route titles as i18n keys + a custom `TitleStrategy`** | Titles follow the language and are re-applied when it changes. Canonical URLs follow the route. |
| **Localized config values** (`{ fr, ar, en? }` + `lang.pick()`) | Replaced six copies of `lang === 'ar' ? … : …` spread across components. |
| **Honest submit outcomes** (`sent`, `not-configured`, `simulated`, `error`) | The interface must never claim a request was sent when it still needs a WhatsApp step. |
| **Demo mode via file replacement** (`environment.demo.ts`) | The production bundle contains no demo behaviour beyond a constant `false` branch, and the demo contains no credentials. Contact actions are intercepted in one place (`DemoService` + `DemoLayerComponent`). |
| **Native `<dialog>`** for the lightbox and notices | The browser provides the focus trap, Escape handling and top-layer rendering, with less code than a custom modal. |
| **Lazy routes** | Initial bundle down from 578 kB to 521 kB raw. The form, EmailJS and Forms code load only on `/rendez-vous`. |
| **Validators as pure functions** | Unit-testable without a component. Dates compare as `YYYY-MM-DD` strings in local time, so there are no time-zone off-by-one errors. |

## Data flow: appointment request
1. Reactive form validation (`tunisianPhone`, `notPastDate`, required fields).
2. `AppointmentService.submit()` returns `simulated` in the demo, `sent` or `error` through EmailJS, or `not-configured` when there are no IDs.
3. The component shows the matching state and moves focus to its heading.
4. `WhatsappService.buildMessage()` writes a localized message. `openChat()` opens `wa.me`, or in the demo shows the notice instead.

## Security & privacy
- No secrets in the repository. EmailJS uses public browser keys, which are empty by default. The demo build has none.
- Form data is not stored. It goes only to EmailJS or to the user's own WhatsApp app.
- `_headers`: `nosniff`, `Referrer-Policy`, `Permissions-Policy`. The Maps iframe is the only `bypassSecurityTrustResourceUrl`, and its URL is a constant.
