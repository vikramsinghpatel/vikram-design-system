import assert from "node:assert/strict";
import { readFile, readdir } from "node:fs/promises";
import path from "node:path";
import test from "node:test";

const read = (file) => readFile(new URL(file, import.meta.url), "utf8");
const walk = async (directory) => {
  const entries = await readdir(new URL(directory, import.meta.url), { withFileTypes: true });
  const nested = await Promise.all(entries.map(async (entry) => {
    const relative = path.join(directory, entry.name);
    return entry.isDirectory() ? walk(relative) : [relative];
  }));
  return nested.flat();
};

test("patterns use the canonical custom Select instead of native select controls", async () => {
  const files = (await walk("../src/patterns")).filter((file) => file.endsWith(".tsx"));
  for (const file of files) {
    const source = await readFile(new URL(file, import.meta.url), "utf8");
    assert.doesNotMatch(source, /<select\b/, "Native select found in " + file);
  }
});

test("dropdown option navigation never scrolls the document", async () => {
  const files = [
    "../src/components/ui/forms/Combobox.tsx",
    "../src/components/ui/forms/MultiSelect.tsx",
    "../src/components/ui/forms/FormControls.tsx",
    "../src/components/ui/navigation/CommandPalette.tsx",
  ];
  for (const file of files) {
    const source = await read(file);
    assert.doesNotMatch(source, /scrollIntoView\s*\(/, "Document-level scrollIntoView found in " + file);
    assert.match(source, /scrollWithinContainer/, "Popup-local scrolling helper missing in " + file);
  }
  const helper = await read("../src/lib/scrollWithinContainer.ts");
  assert.match(helper, /container\.scrollTop/);
  assert.doesNotMatch(helper, /scrollIntoView\s*\(/);
  const menu = await read("../src/components/ui/actions/DropdownMenu.tsx");
  const palette = await read("../src/components/ui/navigation/CommandPalette.tsx");
  const multiSelect = await read("../src/components/ui/forms/MultiSelect.tsx");
  const datePicker = await read("../src/components/ui/forms/AdvancedControls.tsx");
  const timePicker = await read("../src/components/ui/forms/TimePicker.tsx");
  const combobox = await read("../src/components/ui/forms/Combobox.tsx");
  assert.match(menu, /focus\(\{ preventScroll: true \}\)/);
  assert.match(menu, /scrollWithinContainer\(menuRef\.current, item\)/, "Keyboard navigation must reveal focused items inside the menu");
  assert.match(palette, /focus\(\{ preventScroll: true \}\)/);
  assert.match(palette, /if \(open\) \{\s*if \(!dialog\.open\) dialog\.showModal\(\);/);
  assert.match(multiSelect, /focus\(\{ preventScroll: true \}\)/);
  assert.match(datePicker, /target\.focus\(\{ preventScroll: true \}\)/);
  assert.match(timePicker, /focus\(\{ preventScroll: true \}\)/);
  assert.match(combobox, /focus\(\{ preventScroll: true \}\)/);
  assert.doesNotMatch(datePicker, /triggerRef\.current\?\.focus\(\)/);
});

test("branding examples and theme surfaces use semantic brand tokens", async () => {
  const [branding, provider, tokens] = await Promise.all([
    read("../src/pages/BrandingPage.tsx"),
    read("../src/providers/ThemeProvider.tsx"),
    read("../src/styles/tokens.css"),
  ]);
  assert.doesNotMatch(branding, /acme/i);
  assert.doesNotMatch(provider, /min-h-screen/);
  assert.match(tokens, /--vds-m3-color-primary: var\(--vds-color-primary\)/);
  assert.match(tokens, /--vds-m3-color-surface-container-low: var\(--vds-color-surface-muted\)/);
  assert.match(tokens, /--vds-color-secondary: color-mix\(in srgb, var\(--vds-color-primary\)/);
  assert.match(tokens, /--vds-color-focus: var\(--vds-color-primary\)/);
  assert.match(tokens, /--vds-color-secondary-foreground: var\(--vds-color-foreground\)/);
  assert.match(tokens, /--vds-m3-color-on-secondary-container: var\(--vds-color-foreground\)/);
  assert.match(tokens, /\[data-brand="ocean"\]\[data-theme="dark"\][\s\S]*?--vds-color-primary: #b1c5ff/);
  assert.match(tokens, /\[data-brand="forest"\]\[data-theme="dark"\][\s\S]*?--vds-color-primary: #6ddbad/);
});
