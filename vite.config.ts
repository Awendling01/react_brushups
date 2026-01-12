/// <reference types="vitest" />
import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import { resolve } from "node:path";

// vite.config.ts reads from the project root by default before starting the dev server
// module aliasing to use "src/components/..." instead of relative paths

export default defineConfig({
  plugins: [react()],
  resolve: {
    alias: {
      "@components": resolve("src/components"),
      "@hooks": resolve("src/hooks"),
      "@lib": resolve("src/lib"),
      "@contexts": resolve("src/contexts"),
      "@types": resolve("src/types"),
    },
  },
  test: {
    globals: true,
    environment: 'jsdom',
    setupFiles: ['./src/setupTests.ts'],
  },
});