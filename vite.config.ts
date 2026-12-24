import { defineConfig } from "vite";
import react from "@vitejs/plugin-react-swc";
import path from "path";
import { componentTagger } from "lovable-tagger";

function resolveBasePath() {
  if (process.env.VITE_BASE_PATH) {
    return process.env.VITE_BASE_PATH;
  }

  // Vercel serves the site from the domain root.
  if (process.env.VERCEL) {
    return "/";
  }

  // GitHub Pages project site, including GitHub Actions deploys.
  return "/my-portfolio/";
}

// https://vitejs.dev/config/
export default defineConfig(({ mode }) => ({
  base: resolveBasePath(),
  server: {
    host: "::",
    port: 8080,
  },
  plugins: [react(), mode === "development" && componentTagger()].filter(Boolean),
  resolve: {
    alias: {
      "@": path.resolve(import.meta.dirname, "./src"),
    },
  },
}));
