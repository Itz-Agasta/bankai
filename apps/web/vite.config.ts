import { resolve } from "node:path";
import tailwindcss from "@tailwindcss/vite";
import react from "@vitejs/plugin-react";
import basicSsl from "@vitejs/plugin-basic-ssl";
import { defineConfig } from "vite";

export default defineConfig({
  plugins: [react(), tailwindcss(), ...(process.env.HTTPS === "1" ? [basicSsl()] : [])],
  // One .env at the repo root, like the server.
  envDir: resolve(import.meta.dirname, "../.."),
  resolve: {
    alias: {
      "@": resolve(import.meta.dirname, "src"),
      "@fonts": resolve(import.meta.dirname, "node_modules/geist/dist/fonts"),
    },
  },
  server: {
    port: 5173,
    proxy: { "/api": process.env.BANKAI_API ?? "http://localhost:8787" },
  },
});
