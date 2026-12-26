import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import test from "node:test";

const source = async (path) => readFile(new URL(path, import.meta.url), "utf8");
const [theme, switcher, componentEntry] = await Promise.all([
  source("../src/providers/ThemeProvider.tsx"),
  source("../src/components/ui/primitives/AppearanceSwitcher.tsx"),
  source("../src/components/ui/index.ts"),
]);

test("theme provider supports light, dark and system appearance", () => {
  assert.match(theme, /"light" \\| "dark" \\| "system"/);
  assert.match(theme, /prefers-color-scheme: dark/);
  assert.match(theme, /addEventListener\("change"/);
});

test("appearance selection is accessible and exposes the active option", () => {
  assert.match(switcher, /role="group" aria-label="Appearance"/);
  assert.match(switcher, /aria-pressed=\{appearance === value\}/);
  assert.match(switcher, /onClick=\{\(\) => setAppearance\(value\)\}/);
  for (const option of ["Light theme", "Dark theme", "Use device theme"]) {
    assert.ok(switcher.includes(option), `Missing appearance option: ${option}`);
  }
});

test("public entrypoint exports component categories without layout or shell APIs", () => {
  assert.match(componentEntry, /\.\/actions/);
  assert.match(componentEntry, /\.\/forms/);
  assert.match(componentEntry, /\.\/navigation/);
  assert.match(componentEntry, /\.\/surfaces/);
  assert.doesNotMatch(componentEntry, /layout|shell|PageLayout|ApplicationShell/i);
});

test("theme preference is restored and persisted safely", () => {
  assert.match(theme, /getStoredValue\(`\$\{storageKey\}:appearance`/);
  assert.match(theme, /localStorage\.setItem\(`\$\{storageKey\}:appearance`, appearance\)/);
  assert.match(theme, /catch \{/);
});
