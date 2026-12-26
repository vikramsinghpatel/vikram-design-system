import assert from "node:assert/strict";
import { readFile, readdir } from "node:fs/promises";
import path from "node:path";
import test from "node:test";

const read = (file) => readFile(new URL(file, import.meta.url), "utf8");
const allFiles = async (directory) => {
  const entries = await readdir(new URL(directory, import.meta.url), { withFileTypes: true });
  const nested = await Promise.all(entries.map((entry) => {
    const relative = path.join(directory, entry.name);
    return entry.isDirectory() ? allFiles(relative) : [relative];
  }));
  return nested.flat();
};
const [sourceCatalog, navigation, componentDocs] = await Promise.all([
  read("../src/lib/sourceCatalog.ts"),
  read("../src/config/navigation.ts"),
  read("../src/pages/components/componentDocs.ts"),
]);
const matches = (source, expression) => [...source.matchAll(expression)].map((match) => match[1]);

test("every component navigation item has docs and an exported implementation", async () => {
  const componentBlock = navigation.slice(navigation.indexOf("export const componentGroups"));
  const ids = matches(componentBlock, /\bid:\s*"([^"]+)"/g);
  const docsIds = [...componentDocs.matchAll(/^\s*(?:"([^"]+)"|([a-zA-Z0-9_-]+)):\s*\{/gm)].map((match) => match[1] ?? match[2]);
  const documented = new Set(docsIds);
  for (const id of ids) assert.ok(documented.has(id), "Missing component usage docs: " + id);
  const nameMap = sourceCatalog.slice(sourceCatalog.indexOf("const componentNames"), sourceCatalog.indexOf("function toPascalCase"));
  const overrides = Object.fromEntries([...nameMap.matchAll(/"([^"]+)":\s*"([^"]+)"/g)].map((match) => [match[1], match[2]]));
  const sourceFiles = (await allFiles("../src/components/ui")).filter((file) => file.endsWith(".tsx") && !file.endsWith("/index.tsx"));
  const sources = await Promise.all(sourceFiles.map((file) => readFile(new URL(file, import.meta.url), "utf8")));
  const exportedNames = new Set(sources.flatMap((source) => matches(source, /^export\s+(?:function|const|class)\s+([A-Za-z_$][\w$]*)/gm)));
  const pascal = (value) => value.split("-").map((part) => part[0].toUpperCase() + part.slice(1)).join("");
  for (const id of ids) {
    const name = overrides[id] ?? pascal(id);
    assert.ok(exportedNames.has(name), "No exported component implementation found for " + id + " (" + name + ")");
  }
});
