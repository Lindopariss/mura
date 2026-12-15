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

Prices, size, frames, and the Shopify variant identifiers for Intombi I live in `src/config/catalogue.js`. The retail prices were confirmed on 15 December 2026. Medium and year are blank until they are confirmed. The page prints “To be confirmed” for a blank field. Do not invent either value.

Acquire links use `src/config/store.js`, which points at `1kb6jx-z2.myshopify.com`. The product handle is `intombi-i`. The product may answer with a missing page until it is published.

Correspondence details and the opening time live in `src/config/house.js`.

## Invitations

The invitation form posts to `/api/newsletter`. The server reads `SHOPIFY_STOREFRONT_ACCESS_TOKEN` and `SHOPIFY_STORE_DOMAIN` from the environment. Copy `.env.example` to `.env` only on a machine that should hold the token. Leave the token unset until Lindokuhle creates a Storefront access token in Shopify (Headless channel, or a custom app that can create customers). Without the token the form declines and does not call Shopify.

Never commit a token. `.env` is gitignored.

## View in room

Intombi I is drawn at 70 × 100 cm on a wall of 400 × 260 cm, with a 200 cm door and a 160 cm console for scale. Open it from the work, or at `/?view=room` and `/works/intombi-i?view=room`.
