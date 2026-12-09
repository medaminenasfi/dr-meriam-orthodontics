# Features

Screenshots and the walkthrough video are generated locally into `docs/media` with `npm run screenshots` and `npm run video` (desktop 1920×1080, tablet 768×1024, mobile 390×844). That folder is not committed.

## Pages
| Route | Page | Highlights |
|---|---|---|
| `/` | Home | Hero with WhatsApp and appointment calls to action, doctor profile and specialties, clinic strengths, credentials |
| `/resultats` | Our smiles | 6 before/after comparison sliders (pointer, touch and keyboard: ←/→, Shift for bigger steps, Home/End) |
| `/traitements` | Treatments | 4 treatment cards, "when to consult" by age |
| `/aligneurs` | Clear aligners | Benefits and advice (food, hygiene) for fixed appliances and aligners |
| `/cabinet` | The practice | Photo gallery with a modal lightbox (arrow-key browsing, Escape, focus returns to the photo) |
| `/contact` | Contact | Address, two phone numbers, WhatsApp, Google Maps directions and an embedded map |
| `/rendez-vous` | Appointment | Request form and contact sidebar |
| `/faq` | FAQ | Accessible accordion (`aria-expanded` / `aria-controls`) |
| `/*` | 404 | Translated "page not found" with a way back home or to booking |

## Appointment request
- Fields: full name, phone, patient (child/adult), treatment, preferred date, message, privacy consent.
- Validation:
  - Tunisian phone numbers (`+216`, `00216` or local, 8 digits starting 2–9)
  - no past dates, compared in the **local** time zone
  - required fields and length limits
- Accessibility: `aria-invalid`, errors linked with `aria-describedby`, focus moves to the first invalid field, and the result heading receives focus and is announced (`role="status"` / `role="alert"`).
- Outcomes, each with honest wording:
  - **sent**: the email was delivered through EmailJS
  - **last step: send it on WhatsApp**: no email channel exists, so the request is converted into a pre-filled WhatsApp message in the user's language
  - **error**: retry while keeping the values, or fall back to WhatsApp
  - **simulated**: demo build only

## Languages
- French (default), English, Arabic, with right-to-left layout via `dir="rtl"` and logical CSS properties (`start`/`end`).
- Translations load before the first render, so raw keys never flash.
- Page titles and the meta description are translated, and the choice is persisted in `localStorage`.

## Accessibility
- Skip link to `<main>`, a single main landmark, `aria-current="page"` in the navigation.
- The collapsed mobile menu is `inert`. Escape and outside clicks close menus.
- The lightbox and demo notices use native modal `<dialog>`, which traps focus and handles Escape.
- Text contrast meets WCAG AA, with no serious axe violations on any page. Animations respect `prefers-reduced-motion`.

## Performance & SEO
- Every page except home is lazy-loaded. Initial JS + CSS: about 114 kB transferred.
- Canonical URL per route, a sitemap with all pages, JSON-LD `Dentist` schema, Open Graph and Twitter tags.
- Translation files are revalidated (`Cache-Control: no-cache` + ETag) instead of being re-downloaded on every visit.

## Portfolio demo mode (`npm run build:demo`)
- A permanent **"Portfolio demo"** badge explains that features are simulated.
- Appointment submission is simulated: a short delay, then the result "Simulated request (demo)". No network call is made.
- Phone and WhatsApp links open a notice showing what the real site would do, including the exact pre-filled WhatsApp message.
- Before/after images are labelled as illustrative.
- The demo carries `noindex` (meta tag, `X-Robots-Tag` header, `robots.txt`) and has no canonical URL or sitemap. There are no credentials in the build.
