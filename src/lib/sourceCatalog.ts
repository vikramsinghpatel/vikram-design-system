/// <reference types="vite/client" />
import { collectImportDeclarations, stripDesignSystemUiImports } from "./sourceExtraction.mjs";

export type SourceFile = { path: string; content: string };
export type SourceBundleFile = SourceFile;
export type SourceBundle = { files: SourceBundleFile[] };
type ComponentSourceCatalogue = Record<string, string>;

let componentCataloguePromise: Promise<ComponentSourceCatalogue> | undefined;

function loadComponentCatalogue() {
  componentCataloguePromise ??= import("virtual:component-source-catalogue")
    .then((module) => module.default as ComponentSourceCatalogue)
    .catch((error: unknown) => {
      componentCataloguePromise = undefined;
      throw error;
    });
  return componentCataloguePromise;
}

const componentNames: Record<string, string> = {
  "alert-dialog": "AlertDialog", "avatar-group": "AvatarGroup", "command-palette": "CommandPalette",
  "date-picker": "DatePicker", "date-range-picker": "DateRangePicker", "dropdown-menu": "DropdownMenu",
  "empty-state": "EmptyState", "file-upload": "FileUpload", "icon-button": "IconButton",
  "multi-select": "MultiSelect", "radio-group": "RadioGroup", "search-input": "SearchInput",
  "time-picker": "TimePicker", "toggle-group": "ToggleGroup",
};
function toPascalCase(value: string) {
  return value.split("-").map((part) => part.charAt(0).toUpperCase() + part.slice(1)).join("");
}
function normalizePath(path: string) {
  if (path.startsWith("/src/")) return path.slice(1);
  return path.replace(/^\.\.\//, "src/");
}

function extractComponentSource(source: string, name: string) {
  const declarations = [...source.matchAll(/^(?:export\s+)?(?:type|interface|const|let|var|function|class)\s+(\w+)/gm)]
    .map((match, index, all) => ({
      name: match[1],
      start: match.index ?? 0,
      end: all[index + 1]?.index ?? source.length,
    }));
  const target = declarations.find((declaration) => declaration.name === name);
  if (!target) return source;

  const included = new Set([target.name]);
  let combined = source.slice(target.start, target.end);
  let changed = true;
  while (changed) {
    changed = false;
    for (const declaration of declarations) {
      if (included.has(declaration.name)) continue;
      const reference = new RegExp("\\b" + declaration.name + "\\b");
      if (reference.test(combined)) {
        included.add(declaration.name);
        combined += "\n" + source.slice(declaration.start, declaration.end);
        changed = true;
      }
    }
  }

  const imports = collectImportDeclarations(source);
  const selected = declarations
    .filter((declaration) => included.has(declaration.name))
    .map((declaration) => source.slice(declaration.start, declaration.end).trim());
  return [...imports, "", ...selected].join("\n\n");
}

export async function getComponentSource(id: string): Promise<SourceFile | null> {
  const componentFiles = await loadComponentCatalogue();
  const name = componentNames[id] ?? toPascalCase(id);
  const declaration = new RegExp(`export\\s+(?:function|const|class)\\s+${name}\\b`);
  const entries = Object.entries(componentFiles).filter(([path]) => !path.endsWith("/index.tsx"));
  const preferred = entries.filter(([path]) => path.endsWith(`/${name}.tsx`));
  const remaining = entries.filter(([path]) => !path.endsWith(`/${name}.tsx`));
  for (const [path, content] of [...preferred, ...remaining]) {
    if (declaration.test(content)) return { path: normalizePath(path), content: extractComponentSource(content, name) };
  }
  return null;
}

export async function getSourceBundle(source: SourceFile): Promise<SourceBundle> {
  return { files: [{ ...source, content: stripDesignSystemUiImports(source.content) }] };
}
