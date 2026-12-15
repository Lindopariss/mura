import assert from "node:assert/strict";
import test from "node:test";
import { formatEur, formatPrice, formatZar, mediumLabel, yearLabel, works } from "../src/config/catalogue.js";
import { acquireUrl, SHOPIFY_STORE_DOMAIN } from "../src/config/store.js";
import { LAUNCH_ISO } from "../src/config/house.js";
import { recordInvitation } from "./newsletter.mjs";

test("Intombi I prices and size stay in one catalogue record", () => {
  const work = works[0];
  assert.equal(work.widthCm, 70);
  assert.equal(work.heightCm, 100);
  assert.equal(work.medium, "");
  assert.equal(work.year, "");
  assert.equal(mediumLabel(work), "To be confirmed");
  assert.equal(yearLabel(work), "To be confirmed");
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

test("opening moment is 25 December 2026 00:00 SAST", () => {
  assert.equal(new Date(LAUNCH_ISO).toISOString(), "2026-12-24T22:00:00.000Z");
});

test("invitation form declines when the Storefront token is absent", async () => {
  let called = false;
  const result = await recordInvitation({
    email: "collector@example.com",
    env: { SHOPIFY_STORE_DOMAIN: "1kb6jx-z2.myshopify.com" },
    fetchImpl: async () => {
      called = true;
      throw new Error("should not be called");
    },
    headers: { host: "127.0.0.1:5173" },
  });
  assert.equal(result.status, 503);
  assert.equal(result.body.error, "unconfigured");
  assert.equal(called, false);
  assert.equal(JSON.stringify(result).includes("token"), false);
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
