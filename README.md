# This Just Brewed demo

A mobile-first demo for This Just Brewed (Atlanta workplace coffee service): coffee service first, plus an online coffee shop whose orders are drop-shipped by the roaster.

Pages: home (hero, "Where our machines are" slideshow, reviews, upcoming events, free-trial form), shop (15 coffees), product, cart, checkout, order hand-off ("What our roaster receives" plus flow diagram), owner area (demo sign-in: add events and slideshow installs).

Demo labels: every page carries a "Demo, not live" ribbon; reviews, events and install captions are marked "sample". Coffee names are generic origins or neutral This Just Brewed blend names; the roaster is never named. Bag images are mock-ups with a text wordmark. Machine photos are from getthisjustbrewed.com.

## Privacy

No backend, no database, no payment, no email, no analytics, no third-party scripts. Cart, order, events and installs live in the browser's localStorage. The owner sign-in is a demo and accepts any input.

## Run locally

    pnpm install
    pnpm dev        # http://127.0.0.1:8787
    pnpm lint && pnpm test && pnpm build

## Deploy

Cloudflare Worker serving static assets from `public/` (CSP in `public/_headers`). Deploy happens only from `.github/workflows/deploy.yml` on push to `main`, using the org secrets `CLOUDFLARE_API_TOKEN` and `CLOUDFLARE_ACCOUNT_ID`; without them the deploy is skipped. Never deploy from a laptop. Worker name: `thisjustbrewed-demo`.
