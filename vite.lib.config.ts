import { resolve } from "node:path";
import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";

export default defineConfig({
  plugins: [react(), tailwindcss()],
  build: {
    lib: {
      entry: resolve(__dirname, "packages/react/src/index.ts"),
      formats: ["es"],
      fileName: "index",
      cssFileName: "style",
    },
    outDir: "packages/react/dist",
    emptyOutDir: true,
    rollupOptions: {
      external: ["react", "react-dom", "clsx", "tailwind-merge"],
      output: {
        globals: {
          react: "React",
          "react-dom": "ReactDOM",
        },
      },
    },
  },
});
