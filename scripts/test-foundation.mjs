import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import test from "node:test";

const source = async (path) => readFile(new URL(path, import.meta.url), "utf8");
const [theme, switcher, shell, page] = await Promise.all([
  source("../src/providers/ThemeProvider.tsx"),
  source("../src/components/ui/layout/AppearanceSwitcher.tsx"),
  source("../src/components/ui/layout/ApplicationShell.tsx"),
  source("../src/components/ui/layout/PageLayout.tsx"),
]);

test("theme provider supports light, dark and system appearance", () => {
  assert.match(theme, /"light" \| "dark" \| "system"/);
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

test("theme preference is restored and persisted safely", () => {
  assert.match(theme, /getStoredValue\(\`\$\{storageKey\}:appearance\`/);
  assert.match(theme, /localStorage\.setItem\(\`\$\{storageKey\}:appearance\`, appearance\)/);
  assert.match(theme, /catch \{/);
});

test("application shell provides keyboard-operable navigation and skip link", () => {
  assert.match(shell, /<dialog/);
  assert.match(shell, /onCancel=\{\(\) => setOpen\(false\)\}/);
  assert.match(shell, /onNavigate=\{\(\) => setOpen\(false\)\}/);
  assert.match(shell, /Skip to content/);
  assert.match(shell, /aria-expanded=\{open\}/);
  assert.match(shell, /focus-visible:outline/);
});

test("page layout adapts header and aside content responsively", () => {
  assert.match(page, /sm:flex-row/);
  assert.match(page, /lg:grid-cols/);
  assert.match(page, /max-w-7xl/);
});
