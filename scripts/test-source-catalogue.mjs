import assert from "node:assert/strict";
import { access } from "node:fs/promises";
import path from "node:path";
import test, { after, before } from "node:test";
import { createServer } from "vite";
import { collectImportDeclarations, stripDesignSystemUiImports } from "../src/lib/sourceExtraction.mjs";

const root = process.cwd();
let server;
let catalog;
let navigation;
let componentDocs;
let patternCatalog;

before(async () => {
  server = await createServer({
    root,
    server: { middlewareMode: true },
    appType: "custom",
    logLevel: "error",
  });
  [catalog, navigation, componentDocs, patternCatalog] = await Promise.all([
    server.ssrLoadModule("/src/lib/sourceCatalog.ts"),
    server.ssrLoadModule("/src/config/navigation.ts"),
    server.ssrLoadModule("/src/pages/components/componentDocs.ts"),
    server.ssrLoadModule("/src/patterns/catalog.ts"),
  ]);
});

after(async () => {
  await server?.close();
});

async function assertLocalImportsResolve(source) {
  const imports = collectImportDeclarations(source.content);
  for (const statement of imports) {
    const match = statement.match(/\bfrom\s*["']([^"']+)["']|^import\s*["']([^"']+)["']/s);
    const specifier = match?.[1] ?? match?.[2] ?? "";
    if (!specifier.startsWith(".")) continue;

    const base = path.resolve(root, path.dirname(source.path), specifier);
    const candidates = [
      base, ...[".tsx", ".ts", ".jsx", ".js", ".mjs", ".css"].map((extension) => base + extension),
      ...["index.tsx", "index.ts", "index.jsx", "index.js"].map((file) => path.join(base, file)),
    ];
    let resolved = false;
    for (const candidate of candidates) {
      try { await access(candidate); resolved = true; break; } catch { /* try the next supported extension */ }
    }
    assert.ok(resolved, `Unresolved local dependency ${specifier} in ${source.path}`);
  }
}

async function assertCleanBundle(source) {
  const bundle = await catalog.getSourceBundle(source);
  assert.equal(bundle.files.length, 1, `Unexpected unrelated files in ${source.path}`);
  const content = bundle.files[0].content;
  assert.doesNotMatch(content, /from\s*["'][^"']*components\/ui(?:\/|["'])/, `Design-system UI import leaked into ${source.path}`);
  assert.equal(stripDesignSystemUiImports(content), content, `UI import stripping is not idempotent for ${source.path}`);
  await assertLocalImportsResolve({ ...source, content });
}

test("actual source lookup resolves every component and its usage example", async () => {
  const items = navigation.componentGroups.flatMap((group) => group.items);
  assert.ok(items.length > 0);
  for (const item of items) {
    const source = await catalog.getComponentSource(item.id);
    assert.ok(source?.content.trim(), `No implementation returned for component: ${item.id}`);
    assert.match(source.content, /^import\s|^export\s|\bexport\s+(?:function|const|class)\s/m);
    assert.ok(componentDocs.componentDocs[item.id]?.code?.trim(), `No usage example for component: ${item.id}`);
    await assertCleanBundle(source);
  }
});

test("actual source lookup resolves every pattern to its selected implementation", async () => {
  for (const pattern of patternCatalog.patternDefinitions) {
    const source = await catalog.getPatternSource(pattern.id);
    assert.ok(source?.content.trim(), `No implementation returned for pattern: ${pattern.id}`);
    assert.match(source.content, /export\s+(?:function|const|class)\s+\w+/, `Selected pattern is not exported: ${pattern.id}`);
    if (pattern.group === "Marketing") {
      assert.doesNotMatch(source.content, /function MarketingPatterns\s*\(/, `Shared marketing collection leaked into ${pattern.id}`);
    }
    await assertCleanBundle(source);
  }
});

test("actual source lookup resolves every template and preserves required non-UI dependencies", async () => {
  const templates = navigation.templateGroups.flatMap((group) => group.items);
  for (const template of templates) {
    const source = await catalog.getTemplateSource(template.id);
    assert.ok(source?.content.trim(), `No implementation returned for template: ${template.id}`);
    assert.match(source.content, /export\s+(?:function|const|class)\s+\w+/, `Template export missing: ${template.id}`);
    await assertCleanBundle(source);
  }

  const login = await catalog.getTemplateSource("login");
  assert.match(login.content, /import\s+\{\s*VerificationCode\s*\}\s+from\s+["']\.\.\/components\/VerificationCode["']/);
  assert.match(login.content, /<VerificationCode\b/);
});

test("UI import stripping preserves non-UI local component imports", () => {
  const input = [
    'import { Button } from "../components/ui";',
    'import { VerificationCode } from "../components/VerificationCode";',
    'import { formatDate } from "../utils/date";',
    'import React from "react";',
  ].join("\n");
  const output = stripDesignSystemUiImports(input);
  assert.doesNotMatch(output, /from ["']\.\.\/components\/ui["']/);
  assert.match(output, /from ["']\.\.\/components\/VerificationCode["']/);
  assert.match(output, /from ["']\.\.\/utils\/date["']/);
  assert.match(output, /from ["']react["']/);
});
