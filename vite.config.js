import { defineConfig } from "vite";
import tailwindcss from "@tailwindcss/vite";

export default defineConfig(({ isSsrBuild, isPreview }) => ({
  plugins: isSsrBuild ? [] : [tailwindcss()],
  // Preview the actual static routes instead of falling back to the homepage.
  appType: isPreview ? "mpa" : "spa",
  ...(isSsrBuild ? { publicDir: false, build: { emptyOutDir: true } } : {}),
}));
