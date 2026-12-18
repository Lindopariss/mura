# MURA

Gallery site for MURA, the house of Lindokuhle Mkhize. The site presents framed, made-to-order prints. Intombi I is the work currently offered.

The collection opens on 25 December 2026 at 00:00 SAST. This preview is not the public site at mura.gallery.

## Run

```bash
npm install
npm run dev
```

The development server is at http://127.0.0.1:5173.

```bash
npm run build
npm start
```

`npm start` serves the production build on http://127.0.0.1:4173.

## Edit the catalogue

Prices, size, frames, and the Shopify variant identifiers for Intombi I live in `src/config/catalogue.js`. The retail prices were confirmed on 15 December 2026. Intombi I is oil on canvas, 70 × 100 cm. uGogo I (eThekwini) is a preview plate until title and valuation are confirmed.

Acquire links use `src/config/store.js`, which points at `1kb6jx-z2.myshopify.com`. The product handle is `intombi-i`. The product may answer with a missing page until it is published.

Correspondence details and the opening time live in `src/config/house.js`.

## Invitations

The invitation form posts to `/api/newsletter`. Each accepted address is stored on the server, one row per address, with the time it was received. The list stays open when no token is set. When `SHOPIFY_STOREFRONT_ACCESS_TOKEN` is set, the same address is also sent to Shopify. Use the Public access token from the Headless storefront API page. The server sends it in `X-Shopify-Storefront-Access-Token`. Do not use the Private access token for this value. Copy `.env.example` to `.env` only on a machine that should hold the token. Never commit a token. `.env` is gitignored.

## View in room

Intombi I is shown at 70 × 100 cm on a wall of 400 × 260 cm, with a 200 cm door and a 160 cm console for scale. Open it from the work page.

## Directions

The landing page has three directions: `?template=1` Obsidian, `?template=2` Swiss Kunsthalle, `?template=3` Monolith.
