import assert from "node:assert/strict";
import test from "node:test";
import { dimensionLabel, formatEur, formatPrice, formatZar, works } from "../src/config/catalogue.js";
import { acquireUrl, SHOPIFY_STORE_DOMAIN } from "../src/config/store.js";
import { invitationAllowed, recordInvitation } from "./newsletter.mjs";

test("Intombi I prices and size stay in one catalogue record", () => {
  const work = works[0];
  assert.equal(work.widthCm, 70);
  assert.equal(work.heightCm, 100);
  assert.equal(work.medium, "Oil on canvas");
  assert.equal(dimensionLabel(work), "70 × 100 cm");
  assert.equal(works[1].title, "uGogo I (eThekwini)");
  assert.equal(works[1].pending, true);
  assert.equal(formatPrice(work.frames[0]), "€1,450 / R27,403");
  assert.equal(formatPrice(work.frames[1]), "€1,250 / R23,623");
  assert.equal(formatEur(1450), "€1,450");
  assert.equal(formatZar(27403), "R27,403");
});

test("Acquire links use the current store and the Intombi I handle", () => {
  assert.equal(SHOPIFY_STORE_DOMAIN, "1kb6jx-z2.myshopify.com");
  const url = acquireUrl("intombi-i", "68670507548781");
  assert.equal(url, "https://1kb6jx-z2.myshopify.com/products/intombi-i?variant=68670507548781");
});

test("invitation list records an address when the Storefront token is absent", async () => {
  const seen = [];
  let called = false;
  const result = await recordInvitation({
    email: "  Collector@Example.com ",
    env: { SHOPIFY_STORE_DOMAIN: "1kb6jx-z2.myshopify.com" },
    fetchImpl: async () => {
      called = true;
      throw new Error("should not be called");
    },
    save: async (address) => {
      seen.push(address);
      return { already: false };
    },
    headers: { host: "127.0.0.1:5173", origin: "http://127.0.0.1:5173" },
  });
  assert.equal(result.status, 200);
  assert.equal(result.body.ok, true);
  assert.equal(result.body.already, false);
  assert.deepEqual(seen, ["collector@example.com"]);
  assert.equal(called, false);

  const again = await recordInvitation({
    email: "collector@example.com",
    env: {},
    save: async () => ({ already: true }),
    headers: { host: "127.0.0.1:5173", origin: "http://127.0.0.1:5173" },
  });
  assert.equal(again.status, 200);
  assert.equal(again.body.already, true);
});

test("a stored invitation is still kept when a later Shopify call fails", async () => {
  let called = false;
  const result = await recordInvitation({
    email: "collector@example.com",
    env: { SHOPIFY_STOREFRONT_ACCESS_TOKEN: "configured", SHOPIFY_STORE_DOMAIN: "1kb6jx-z2.myshopify.com" },
    fetchImpl: async () => {
      called = true;
      throw new Error("shopify unavailable");
    },
    save: async () => ({ already: false }),
    headers: { host: "127.0.0.1:5173", origin: "http://127.0.0.1:5173" },
  });
  assert.equal(called, true);
  assert.equal(result.status, 200);
  assert.equal(result.body.ok, true);
  assert.equal(JSON.stringify(result).includes("configured"), false);
});

test("a hosted invitation is accepted when the forwarded host matches the public origin", async () => {
  const result = await recordInvitation({
    email: "collector@example.com",
    env: {},
    save: async () => ({ already: false }),
    headers: {
      host: "internal.apps.local",
      "x-forwarded-host": "mura.apps.grok.bot",
      origin: "https://mura.apps.grok.bot",
      "sec-fetch-site": "same-origin",
    },
  });
  assert.equal(result.status, 200);
  assert.equal(result.body.ok, true);
});

test("invitation requests from one address are limited within the window", () => {
  const store = new Map();
  const now = 1_000_000;
  for (let i = 0; i < 6; i += 1) {
    assert.equal(invitationAllowed("203.0.113.8", now + i, store), true);
  }
  assert.equal(invitationAllowed("203.0.113.8", now + 10, store), false);
  assert.equal(invitationAllowed("203.0.113.9", now + 10, store), true);
});

test("an invitation without an origin or referer is refused", async () => {
  const result = await recordInvitation({
    email: "collector@example.com",
    env: {},
    save: async () => ({ already: false }),
    headers: { host: "127.0.0.1:5173" },
  });
  assert.equal(result.status, 403);
});

test("a cross-site invitation is refused before any token is used", async () => {
  const result = await recordInvitation({
    email: "collector@example.com",
    env: { SHOPIFY_STOREFRONT_ACCESS_TOKEN: "configured" },
    fetchImpl: async () => {
      throw new Error("should not be called");
    },
    headers: { host: "127.0.0.1:5173", "sec-fetch-site": "cross-site", origin: "https://example.com" },
  });
  assert.equal(result.status, 403);
});
