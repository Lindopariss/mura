import { randomBytes } from "node:crypto";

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

function originAllowed(headers) {
  const site = headers["sec-fetch-site"];
  if (site && site !== "same-origin" && site !== "none") return false;
  const origin = headers.origin;
  const host = headers.host;
  if (!origin) return true;
  try {
    return new URL(origin).host === host;
  } catch {
    return false;
  }
}

/**
 * Records an invitation address with the Storefront API.
 * Without SHOPIFY_STOREFRONT_ACCESS_TOKEN the call is refused and Shopify is not contacted.
 * The token is never returned or logged.
 */
export async function recordInvitation({ email, env = process.env, fetchImpl = fetch, headers = {} }) {
  if (!originAllowed(headers)) {
    return { status: 403, body: { ok: false, error: "rejected" } };
  }

  const address = typeof email === "string" ? email.trim() : "";
  if (!EMAIL_PATTERN.test(address) || address.length > 254) {
    return { status: 400, body: { ok: false, error: "invalid" } };
  }

  const token = storefrontToken(env);
  if (!token) {
    return { status: 503, body: { ok: false, error: "unconfigured" } };
  }

  const password = `${randomBytes(18).toString("base64url")}aA1`;
  const domain = storeDomain(env);

  let response;
  try {
    response = await fetchImpl(`https://${domain}/api/${STOREFRONT_API_VERSION}/graphql.json`, {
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
  } catch {
    return { status: 502, body: { ok: false, error: "unavailable" } };
  }

  if (!response.ok) {
    return { status: 502, body: { ok: false, error: "unavailable" } };
  }

  let payload;
  try {
    payload = await response.json();
  } catch {
    return { status: 502, body: { ok: false, error: "unavailable" } };
  }

  const result = payload?.data?.customerCreate;
  const userErrors = result?.customerUserErrors ?? [];
  const taken = userErrors.some((error) => error.code === "TAKEN" || error.code === "CUSTOMER_DISABLED");
  if (taken) {
    return { status: 200, body: { ok: true, already: true } };
  }
  if (userErrors.length || payload?.errors || !result?.customer?.id) {
    return { status: 502, body: { ok: false, error: "unavailable" } };
  }

  return { status: 200, body: { ok: true } };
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
