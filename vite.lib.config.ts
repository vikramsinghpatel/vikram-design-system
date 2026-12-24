import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";

export default defineConfig({
  plugins: [react(), tailwindcss()],
  build: {
    lib: {
      entry: {
        index: "packages/react/src/index.ts",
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
        id.startsWith("react") || id === "clsx" || id === "tailwind-merge",
    },
  },
});