# This Just Brewed

The website for This Just Brewed, an Atlanta, GA workplace coffee-machine service (getthisjustbrewed.com). Static files only: no backend, no database, no forms, no analytics, no third-party scripts.

The workplace coffee service is the whole offer today. The online shop is "coming soon" (`/shop/`). The partner roaster is never named anywhere on the site.

## Pages

`/` home, `/coffee-machines/`, `/coffee-services/`, `/gourmet-coffee/`, `/environmentally-friendly-coffee/`, `/office-coffee-machine-faq/`, `/free-trial/`, `/contact/`, `/privacy-policy/`, `/policy-cookies/`, `/policy-terms-of-use/`, `/shop/` (coming soon), `/404.html`. URLs match the old WordPress site so existing links still land. Free trial and contact use phone and email buttons, not forms.

Links are root-absolute (`/styles.css`), so the site works only at a domain root (the custom domain, or `pnpm dev`).

## Run locally

    pnpm install
    pnpm dev        # http://127.0.0.1:8787
    pnpm lint && pnpm test && pnpm build

## Deploy

`.github/workflows/deploy.yml`, on push to `main`:

- Job `pages`: runs only in `KMentnech/Ferosh`; lint, test, then publishes `public/` to GitHub Pages (`public/CNAME` = getthisjustbrewed.com, `public/.nojekyll`).
- Job `cloudflare`: preview Worker `thisjustbrewed-demo` from the Northvalley repo; skipped without the Cloudflare secrets.

Never deploy from a laptop. GitHub Pages ignores `public/_headers`, so every page carries the Content-Security-Policy as a `<meta http-equiv>` tag (`frame-ancestors` stays header-only in `_headers`, read by the Cloudflare preview).

## Rules

- The partner roaster must not be named on any page, image text or code. `tests/site.test.js` fails the build if it appears.
- No inline scripts or styles.
