import { resolve } from "node:path";
import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";

export default defineConfig({
  plugins: [react(), tailwindcss()],
  build: {
    lib: {
      entry: resolve(process.cwd(), "packages/react/src/index.ts"),
      formats: ["es"],
      fileName: "index",
      cssFileName: "style",
    },
    outDir: resolve(process.cwd(), "packages/react/dist"),
    emptyOutDir: true,
    rollupOptions: {
      external: (id) =>
        id.startsWith("react") || id === "clsx" || id === "tailwind-merge",
    },
  },
});