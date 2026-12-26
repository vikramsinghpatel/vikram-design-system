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
const [patterns, registry, sourceCatalog, navigation, componentDocs] = await Promise.all([
  read("../src/patterns/catalog.ts"),
  read("../src/patterns/registry.tsx"),
  read("../src/lib/sourceCatalog.ts"),
  read("../src/config/navigation.ts"),
  read("../src/pages/components/componentDocs.ts"),
]);

const matches = (text, expression) => [...text.matchAll(expression)].map((match) => match[1]);
const objectBlock = (source, name, nextMarker) => {
  const start = source.indexOf(name);
  const end = nextMarker ? source.indexOf(nextMarker, start) : source.length;
  assert.notEqual(start, -1, name + " declaration missing");
  return source.slice(start, end < 0 ? undefined : end);
};

test("every pattern catalogue item has exactly one preview and source mapping", async () => {
  const ids = matches(patterns, /\bid:\s*"([^"]+)"/g);
  const registryIds = matches(registry, /^\s*"([^"]+)":\s*\{/gm);
  const sourceMap = objectBlock(sourceCatalog, "const patternFilesById", "function toPascalCase");
  const sourceIds = matches(sourceMap, /"([^"]+)":\s*"[^"]+\.tsx"/g);
  assert.equal(new Set(ids).size, ids.length, "pattern IDs must be unique");
  assert.deepEqual([...registryIds].sort(), [...ids].sort(), "preview registry must match catalogue");
  assert.deepEqual([...sourceIds].sort(), [...ids].sort(), "source map must match catalogue");

  const mappedFiles = matches(sourceMap, /:\s*"([^"]+\.tsx)"/g);
  const existing = new Set((await allFiles("../src")).map((file) => path.basename(file)));
  for (const file of mappedFiles) assert.ok(existing.has(file), "Missing pattern source file: " + file);
});

test("every component navigation item has docs and an exported implementation", async () => {
  const componentBlock = objectBlock(navigation, "export const componentGroups", "export const templateGroups");
  const ids = matches(componentBlock, /\bid:\s*"([^"]+)"/g);
  const docsIds = [...componentDocs.matchAll(/^\s*(?:"([^"]+)"|([a-zA-Z0-9_-]+)):\s*\{/gm)].map((match) => match[1] ?? match[2]);
  const documented = new Set(docsIds);
  for (const id of ids) assert.ok(documented.has(id), "Missing component usage docs: " + id);

  const nameMap = objectBlock(sourceCatalog, "const componentNames", "const patternFilesById");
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

test("template navigation IDs match source lookup and template files", async () => {
  const templateBlock = objectBlock(navigation, "export const templateGroups");
  const ids = matches(templateBlock, /\bid:\s*"([^"]+)"/g);
  const templateSet = objectBlock(sourceCatalog, "const templateIds", "const templateFiles");
  const sourceIds = matches(templateSet, /"([^"]+)"/g);
  assert.deepEqual([...sourceIds].sort(), [...ids].sort(), "template source allowlist must match navigation");
  const templates = await Promise.all([
    read("../src/pages/PortalTemplate.tsx"),
    read("../src/pages/DashboardTemplate.tsx"),
    read("../src/pages/RecordsTemplate.tsx"),
    read("../src/pages/SettingsTemplate.tsx"),
    read("../src/pages/AuthenticationTemplates.tsx"),
  ]);
  for (const name of ["PortalTemplate", "DashboardTemplate", "RecordsTemplate", "SettingsTemplate", "LoginTemplate", "RegisterTemplate", "OtpVerificationTemplate", "ForgotPasswordTemplate", "ResetPasswordTemplate", "EmailVerificationTemplate", "MfaChallengeTemplate", "InviteAcceptanceTemplate"]) {
    assert.ok(templates.some((source) => source.includes(name)), "Missing template implementation: " + name);
  }
});
