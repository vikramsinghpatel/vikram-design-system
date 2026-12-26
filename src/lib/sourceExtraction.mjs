const importPattern = /^import\s+(?:[\s\S]*?\s+from\s*)?["'][^"']+["']\s*;?/gm;

export function collectImportDeclarations(source) {
  return [...source.matchAll(importPattern)].map((match) => match[0].trim());
}

export function stripDesignSystemUiImports(source) {
  return source.replace(importPattern, (statement) => {
    const match = statement.match(/\bfrom\s*["']([^"']+)["']|^import\s*["']([^"']+)["']/s);
    const importPath = match?.[1] ?? match?.[2] ?? "";
    const isDesignSystemUi = /^\.\/(?:Separator|FormControls|AdvancedControls|TimePicker|Combobox)$/.test(importPath) || /^(?:\.{1,2}\/)+(?:components\/ui(?:\/|$)|ui$|(?:actions|data-display|feedback|forms|layout|loading|navigation|overlays)\/)/.test(importPath);
    return isDesignSystemUi ? "" : statement;
  }).replace(/\n{3,}/g, "\n\n").trim();
}
