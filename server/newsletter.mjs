import { randomBytes } from "node:crypto";
import { saveInvitation } from "./db.mjs";

const STOREFRONT_API_VERSION = "2025-01";
const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

const MUTATION = `
  mutation customerCreate($input: CustomerCreateInput!) {
    customerCreate(input: $input) {
      customer { id }
      customerUserErrors { code field message }
    }
  }
`;

export function storeDomain(env = process.env) {
  const raw = (env.SHOPIFY_STORE_DOMAIN || "1kb6jx-z2.myshopify.com").trim();
  return raw.replace(/^https?:\/\//, "").replace(/\/$/, "");
}

export function storefrontToken(env = process.env) {
  const token = env.SHOPIFY_STOREFRONT_ACCESS_TOKEN;
  return typeof token === "string" ? token.trim() : "";
}

const PUBLIC_HOSTS = new Set([
  "mura.apps.grok.bot",
  "mura.gallery",
  "www.mura.gallery",
  "muragallery.com",
  "www.muragallery.com",
]);

function firstHost(value) {
  if (typeof value !== "string" || !value.trim()) return "";
  return value.split(",")[0].trim().toLowerCase();
}

function hostName(value) {
  return firstHost(value).replace(/:\d+$/, "");
}

function originAllowed(headers) {
  const site = headers["sec-fetch-site"];
  if (site && site !== "same-origin" && site !== "none") return false;
  const origin = headers.origin;
  if (!origin) return true;
  try {
    const originHost = new URL(origin).host.toLowerCase();
    const requestHosts = [firstHost(headers.host), firstHost(headers["x-forwarded-host"])].filter(Boolean);
    if (requestHosts.includes(originHost)) return true;
    const originName = hostName(originHost);
    if (!PUBLIC_HOSTS.has(originName)) return false;
    return requestHosts.some((host) => host === originHost || PUBLIC_HOSTS.has(hostName(host)));
  } catch {
    return false;
  }
}

function normalizeEmail(email) {
  const address = typeof email === "string" ? email.trim().toLowerCase() : "";
  if (!EMAIL_PATTERN.test(address) || address.length > 254) return "";
  return address;
}

async function forwardToShopify(address, env, fetchImpl) {
  const token = storefrontToken(env);
  if (!token) return;
  const password = `${randomBytes(18).toString("base64url")}aA1`;
  const domain = storeDomain(env);
  await fetchImpl(`https://${domain}/api/${STOREFRONT_API_VERSION}/graphql.json`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Accept: "application/json",
      "X-Shopify-Storefront-Access-Token": token,
    },
    body: JSON.stringify({
      query: MUTATION,
      variables: {
        input: {
          email: address,
          password,
          acceptsMarketing: true,
        },
      },
    }),
  });
}

/**
 * Records an invitation address on the server.
 * When SHOPIFY_STOREFRONT_ACCESS_TOKEN is set, the address is also sent to Shopify.
 * The token is never returned or logged. A missing token does not close the list.
 */
export async function recordInvitation({
  email,
  env = process.env,
  fetchImpl = fetch,
  headers = {},
  save = saveInvitation,
}) {
  if (!originAllowed(headers)) {
    return { status: 403, body: { ok: false, error: "rejected" } };
  }

  const address = normalizeEmail(email);
  if (!address) {
    return { status: 400, body: { ok: false, error: "invalid" } };
  }

  let stored;
  try {
    stored = await save(address);
  } catch {
    return { status: 502, body: { ok: false, error: "unavailable" } };
  }

  if (storefrontToken(env)) {
    try {
      await forwardToShopify(address, env, fetchImpl);
    } catch {
      // The address is already kept. A later Shopify failure does not undo it.
    }
  }

  return { status: 200, body: { ok: true, already: Boolean(stored?.already) } };
}

export async function readJsonBody(req, limit = 2048) {
  const chunks = [];
  let size = 0;
  for await (const chunk of req) {
    size += chunk.length;
    if (size > limit) {
      const error = new Error("too_large");
      error.code = "too_large";
      throw error;
    }
    chunks.push(chunk);
  }
  const raw = Buffer.concat(chunks).toString("utf8");
  if (!raw) return {};
  return JSON.parse(raw);
}

export function sendJson(res, status, body) {
  const payload = JSON.stringify(body);
  res.statusCode = status;
  res.setHeader("Content-Type", "application/json; charset=utf-8");
  res.setHeader("Cache-Control", "no-store");
  res.end(payload);
}

const RATE_WINDOW_MS = 10 * 60 * 1000;
const RATE_MAX = 6;
const rateHits = new Map();

export function clientAddress(req) {
  const forwarded = req.headers?.["x-forwarded-for"];
  if (typeof forwarded === "string" && forwarded.trim()) return forwarded.split(",")[0].trim();
  return req.socket?.remoteAddress || "unknown";
}

export function invitationAllowed(key, now = Date.now(), store = rateHits) {
  const recent = (store.get(key) || []).filter((stamp) => now - stamp < RATE_WINDOW_MS);
  if (recent.length >= RATE_MAX) {
    store.set(key, recent);
    return false;
  }
  recent.push(now);
  store.set(key, recent);
  return true;
}

export async function handleNewsletter(req, res) {
  if (req.method === "OPTIONS") {
    res.statusCode = 204;
    res.end();
    return;
  }
  if (req.method !== "POST") {
    sendJson(res, 405, { ok: false, error: "rejected" });
    return;
  }

  if (!invitationAllowed(clientAddress(req))) {
    sendJson(res, 429, { ok: false, error: "limited" });
    return;
  }

  let body;
  try {
    body = await readJsonBody(req);
  } catch (error) {
    const code = error.code === "too_large" ? "rejected" : "invalid";
    sendJson(res, error.code === "too_large" ? 413 : 400, { ok: false, error: code });
    return;
  }

  const result = await recordInvitation({
    email: body?.email,
    headers: req.headers,
  });
  sendJson(res, result.status, result.body);
}
