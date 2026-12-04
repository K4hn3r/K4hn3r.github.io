import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

export default defineConfig({
  plugins: [react()],
  build: {
    rollupOptions: {
      input: [
        "index.html",
        "projects/index.html",
        "projects/mini-siem/index.html",
        "projects/homelab/index.html",
        "projects/clone-hero/index.html",
      ],
    },
  },
});
