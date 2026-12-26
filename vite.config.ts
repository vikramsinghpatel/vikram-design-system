import { defineConfig, type Plugin } from "vite";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";

const componentSourceCatalogueId = "virtual:component-source-catalogue";
const resolvedComponentSourceCatalogueId = `\0${componentSourceCatalogueId}`;

function componentSourceCatalogue(): Plugin {
  return {
    name: "component-source-catalogue",
    resolveId(id) {
      return id === componentSourceCatalogueId ? resolvedComponentSourceCatalogueId : undefined;
    },
    load(id) {
      if (id !== resolvedComponentSourceCatalogueId) return undefined;
      return `
        const files = import.meta.glob("/src/components/ui/**/*.tsx", {
          eager: true,
          query: "?raw",
          import: "default",
        });
        export default files;
      `;
    },
  };
}

export default defineConfig({
  plugins: [componentSourceCatalogue(), react(), tailwindcss()],
});
