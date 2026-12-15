/** Online store. Acquire links are built from this domain. */
export const SHOPIFY_STORE_DOMAIN = "1kb6jx-z2.myshopify.com";

export function acquireUrl(handle, variantId) {
  const url = new URL(`https://${SHOPIFY_STORE_DOMAIN}/products/${handle}`);
  if (variantId) url.searchParams.set("variant", String(variantId));
  return url.toString();
}
