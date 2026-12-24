import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";

export default defineConfig({
  plugins: [react(), tailwindcss()],
  build: {
    lib: {
      entry: {
        index: "packages/react/src/index.ts",
        patterns: "packages/react/src/patterns.tsx",
        templates: "packages/react/src/templates.tsx",
        styles: "packages/react/src/styles-entry.ts",
      },
      formats: ["es"],
      fileName: "[name]",
      cssFileName: "style",
    },
    outDir: "packages/react/dist",
    emptyOutDir: true,
    rollupOptions: {
      external: (id) =>
        id === "react" ||
        id.startsWith("react/") ||
        id === "react-dom" ||
        id.startsWith("react-dom/") ||
        id === "clsx" ||
        id === "tailwind-merge",
    },
  },
});
