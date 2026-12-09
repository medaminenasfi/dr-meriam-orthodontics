# Deployment

Two independent deployments, both static and both free:

| | Production (clinic) | Portfolio demo |
|---|---|---|
| Build | `npm run build` | `npm run build:demo` |
| Output | `dist/dr-meriam-website/browser` | `dist/demo/browser` |
| Host | Render static site (current) | **Cloudflare Pages** (free plan) |
| Contact actions | Real (WhatsApp, phone, EmailJS if configured) | Simulated and labelled |
| Indexing | Indexed (sitemap, canonical) | `noindex` (meta + header + robots.txt) |

> Nothing has been deployed as part of this work. Both deployments below need the owner's approval.

## Production — Render (existing)
Static site settings:
- Root directory: `dr-meriam-website`
- Build command: `npm ci && npm run build`
- Publish directory: `dist/dr-meriam-website/browser`
- Rewrite rule (needed for deep links such as `/faq`): Source `/*` → Destination `/index.html`, Action **Rewrite**
- Recommended header: `/i18n/*` → `Cache-Control: no-cache` (translations are revalidated, so updates show at once)

### Optional: enable email delivery
1. Create an EmailJS account, an email service and a template using the variables `from_name`, `reply_to`, `patient_category`, `treatment_type`, `preferred_date`, `message`, `language`.
2. Put the **public** key, service ID and template ID in `src/environments/environment.prod.ts`.
3. Rebuild. The form now reports "Request sent" only when EmailJS confirms delivery.

## Portfolio demo — Cloudflare Pages ($0)
### Option A: direct upload with Wrangler (no Git integration)
```bash
cd dr-meriam-website
npm ci && npm run build:demo
npx wrangler login                       # opens the browser once
npx wrangler pages project create dr-meriam-orthodontics-demo --production-branch main
npx wrangler pages deploy dist/demo/browser --project-name dr-meriam-orthodontics-demo
```
Result: `https://dr-meriam-orthodontics-demo.pages.dev`

### Option B: Git integration (deploys on every push)
Cloudflare dashboard → Workers & Pages → Create → Pages → Connect to Git → select the repository, then:
- Root directory: `dr-meriam-website`
- Build command: `npm ci && npm run build:demo`
- Build output directory: `dist/demo/browser`
- Environment variable: `NODE_VERSION=22` (or newer)

`scripts/prepare-demo.mjs` generates what Cloudflare Pages needs:
- `_redirects`: `/* /index.html 200` (SPA deep links)
- `_headers`: `X-Robots-Tag: noindex`, security headers, no-cache for `/i18n/*`
- `robots.txt` with `Disallow: /`, and the sitemap removed
- `index.html`: robots meta added, canonical and `og:url` removed

### Verify after deploying
- `/faq` and `/does-not-exist` load directly (SPA fallback and 404 page)
- The "Portfolio demo" badge is visible. Submitting the form shows "Simulated request (demo)".
- `curl -I https://<project>.pages.dev` shows `x-robots-tag: noindex, nofollow`

## Alternatives (also free)
- Netlify: reads the same `_redirects` and `_headers` files.
- GitHub Pages: needs a `404.html` copy of `index.html` for deep links, and has no custom headers.

## Secrets checklist
- [x] No private keys in the repository or the builds. EmailJS IDs are public browser identifiers, and empty in the demo.
- [x] `.env*` files are git-ignored.
- [x] The demo never calls EmailJS or WhatsApp (verified by e2e: zero requests).
