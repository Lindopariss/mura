import react from "@vitejs/plugin-react";
import { loadEnv } from "vite";
import { defineConfig } from "vite";
import { handleNewsletter } from "./server/newsletter.mjs";

function newsletterPlugin() {
  const attach = (server) => {
    const mode = server.config.mode;
    const env = loadEnv(mode, process.cwd(), "");
    for (const key of ["SHOPIFY_STORE_DOMAIN", "SHOPIFY_STOREFRONT_ACCESS_TOKEN"]) {
      if (!process.env[key] && env[key]) process.env[key] = env[key];
    }
    server.middlewares.use("/api/newsletter", (req, res) => {
      handleNewsletter(req, res);
    });
  };
  return {
    name: "mura-newsletter",
    configureServer: attach,
    configurePreviewServer: attach,
  };
}

export default defineConfig({
  plugins: [react(), newsletterPlugin()],
  server: {
    host: "127.0.0.1",
    port: 5173,
    strictPort: true,
  },
  preview: {
    host: "127.0.0.1",
    port: 4173,
    strictPort: true,
  },
});
