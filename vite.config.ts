import { defineConfig } from "vite";
import react from "@vitejs/plugin-react-swc";
import path from "path";
import { componentTagger } from "@leadconnector/vibe-tagger";

// https://vitejs.dev/config/
export default defineConfig(({ mode }) => ({
  server: {
    host: "::",
    port: 8080,
    allowedHosts: [".modal.host"],
    hmr: {
      overlay: false,
    },
  },
  plugins: [
    react(),
    mode === "development" && componentTagger({ tailwindConfig: true }),
  ].filter(Boolean),
  build: {
    // one JS file keeps the static upload small (Vercel drop: max 32 files per upload)
    // home page in the main bundle; every other route in one lazy "pages" chunk (keeps the drop upload small)
    rollupOptions: {
      output: {
        manualChunks(id: string) {
          if (id.includes("node_modules")) return "vendor";
          if (/\/src\/pages\/(?!Index)/.test(id) || /caseStudyDetails|CaseStudyBlocks|WebsitesGrid/.test(id)) return "pages";
        },
      },
    },
    assetsInlineLimit: 40000,
  },
  resolve: {
    alias: {
      "@": path.resolve(__dirname, "./src"),
    },
  },
}));
