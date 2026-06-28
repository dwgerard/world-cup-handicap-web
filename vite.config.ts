import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

// GitHub Pages project sites live at https://<user>.github.io/<repo>/
// Set VITE_BASE_PATH=/your-repo-name/ when building for Pages.
const base = process.env.VITE_BASE_PATH || "/";

export default defineConfig({
  plugins: [react()],
  base,
  build: {
    outDir: "dist",
    assetsDir: "assets",
  },
});
