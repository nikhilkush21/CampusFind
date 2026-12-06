// vite.config.js - Vite settings for the React app
import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

export default defineConfig({
  plugins: [react()],
  optimizeDeps: {
    force: true,
  },
  build: {
    rollupOptions: {
      // use the pure-JS rollup build, avoids the blocked native .node binary
    },
  },
});
