import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

// Base path is set for GitHub Pages project sites.
// When served from https://<user>.github.io/<repo>/ the base must match the repo name.
export default defineConfig({
  plugins: [react()],
  base: process.env.VITE_BASE ?? "/",
});
