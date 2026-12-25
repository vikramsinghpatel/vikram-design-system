import { readFile, writeFile } from "node:fs/promises";
import { fileURLToPath } from "node:url";
import path from "node:path";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const sourcePath = path.join(root, "tokens/tokens.json");
const outputPath = path.join(root, "src/styles/tokens.css");
const tokens = JSON.parse(await readFile(sourcePath, "utf8"));

const requiredGroups = ["m3", "primitives", "themes", "brands", "typography", "spacing", "sizing", "radius", "border-width", "opacity", "interaction", "motion", "elevation", "z-index", "breakpoints"];
for (const group of requiredGroups) {
  if (!tokens[group] || typeof tokens[group] !== "object") throw new Error(`Missing token group: ${group}`);
}
const fontSizes = tokens.typography?.["font-size"];
if (!fontSizes || typeof fontSizes !== "object" || Array.isArray(fontSizes)) throw new Error("Typography font-size tokens are required.");
for (const [name, value] of Object.entries(fontSizes)) {
  if (typeof value !== "string" || !/^(?:\d+(?:\.\d+)?)(?:px|rem)$/.test(value)) throw new Error(`Invalid font size token ${name}: ${value}`);
  const pixels = value.endsWith("rem") ? Number.parseFloat(value) * 16 : Number.parseFloat(value);
  if (pixels < 12) throw new Error(`Font size token ${name} is below the 12px minimum: ${value}`);
}
if (!tokens.themes.light?.color || !tokens.themes.dark?.color) {
  throw new Error("Both light and dark semantic colour maps are required.");
}
const primitiveColors = tokens.primitives.color;
if (!primitiveColors || typeof primitiveColors !== "object" || Array.isArray(primitiveColors) || Object.keys(primitiveColors).length === 0) {
  throw new Error("At least one primitive colour token is required.");
}
for (const [name, value] of Object.entries(primitiveColors)) {
  if (typeof value !== "string" || !/^#[0-9a-fA-F]{6}$/.test(value)) {
    throw new Error(`Primitive colour ${name} must be a six-digit hex value.`);
  }
}
if (!tokens.brands || typeof tokens.brands !== "object" || !tokens.brands.default) {
  throw new Error("A default brand definition is required.");
}
const allowedColorValues = (value, path) => {
  if (typeof value !== "string" || !value.trim()) throw new Error(`Invalid colour token value: ${path}`);
  if (value.startsWith("$") && !Object.hasOwn(primitiveColors, value.slice(1))) {
    throw new Error(`Unknown primitive colour reference at ${path}: ${value}`);
  }
  if (value.startsWith("#") && !/^#[0-9a-fA-F]{6}$/.test(value)) {
    throw new Error(`Invalid hex colour at ${path}: ${value}`);
  }
};
for (const [themeName, theme] of Object.entries(tokens.themes)) {
  if (!theme.color || typeof theme.color !== "object" || Array.isArray(theme.color)) {
    throw new Error(`Theme ${themeName} must define a semantic colour map.`);
  }
  for (const [role, value] of Object.entries(theme.color)) allowedColorValues(value, `themes.${themeName}.color.${role}`);
}
for (const [brandName, brand] of Object.entries(tokens.brands)) {
  if (!brand.color || typeof brand.color !== "object" || Array.isArray(brand.color)) {
    throw new Error(`Brand ${brandName} must define a colour override map.`);
  }
  for (const [role, value] of Object.entries(brand.color)) allowedColorValues(value, `brands.${brandName}.color.${role}`);
  if (brandName !== "default" && Object.hasOwn(brand.color, "primary")) {
    for (const role of ["primary-hover", "primary-active", "on-primary"]) {
      if (!Object.hasOwn(brand.color, role)) {
        throw new Error(`Brand ${brandName} defines primary but is missing its ${role} state.`);
      }
    }
  }
}
const lightRoles = Object.keys(tokens.themes.light.color).sort();
const darkRoles = Object.keys(tokens.themes.dark.color).sort();
if (JSON.stringify(lightRoles) !== JSON.stringify(darkRoles)) {
  throw new Error("Light and dark themes must define exactly the same semantic colour roles.");
}
const primitiveNames = new Set(Object.keys(tokens.primitives.color));
for (const [themeName, theme] of Object.entries(tokens.themes)) {
  for (const [role, value] of Object.entries(theme.color)) {
    if (typeof value !== "string" || !value.trim()) throw new Error(`Invalid ${themeName} colour token: ${role}`);
    if (value.startsWith("$") && !primitiveNames.has(value.slice(1))) {
      throw new Error(`Unknown primitive colour reference in ${themeName}.${role}: ${value}`);
    }
  }
}
const semanticRoles = new Set(lightRoles);
for (const [brandName, brand] of Object.entries(tokens.brands)) {
  for (const role of Object.keys(brand.color ?? {})) {
    if (!semanticRoles.has(role)) throw new Error(`Unknown semantic colour role in brand ${brandName}: ${role}`);
  }
}

const m3ColorRoles = new Set(Object.keys(tokens.m3.color.light));
for (const [brandName, brand] of Object.entries(tokens.brands)) {
  if (brand.m3 !== undefined) {
    for (const themeName of ["light", "dark"]) {
      const overrides = brand.m3[themeName];
      if (!overrides || typeof overrides !== "object" || Array.isArray(overrides)) {
        throw new Error(`Brand ${brandName} must define M3 light and dark role overrides.`);
      }
      for (const [role, value] of Object.entries(overrides)) {
        if (!m3ColorRoles.has(role)) throw new Error(`Unknown M3 color role in brand ${brandName}: ${role}`);
        if (typeof value !== "string" || !/^#[0-9a-fA-F]{6}$/.test(value)) {
          throw new Error(`M3 brand color ${brandName}/${themeName}/${role} must be a six-digit hex value.`);
        }
      }
      for (const role of ["primary", "on-primary", "primary-container", "on-primary-container", "secondary", "on-secondary", "secondary-container", "on-secondary-container", "tertiary", "on-tertiary", "tertiary-container", "on-tertiary-container", "surface-tint", "inverse-primary"]) {
        if (!Object.hasOwn(overrides, role)) throw new Error(`Brand ${brandName} is missing M3 ${themeName} role: ${role}`);
      }
    }
  }
}

const toHex = (value, colors) => {
  const resolved = value.startsWith("$") ? tokens.primitives.color[value.slice(1)] : value;
  if (/^#[0-9a-fA-F]{6}$/.test(resolved)) return resolved;
  const mix = resolved.match(/^color-mix\(\s*in srgb,\s*var\(--vds-color-primary\)\s+(\d+(?:\.\d+)?)%,\s*var\(--vds-color-surface\)\)$/);
  if (!mix) return null;
  const first = toHex(colors.primary, colors);
  const second = toHex(colors.surface, colors);
  if (!first || !second) return null;
  const amount = Number(mix[1]) / 100;
  const channels = [1, 3, 5].map((offset) =>
    Math.round(parseInt(first.slice(offset, offset + 2), 16) * amount + parseInt(second.slice(offset, offset + 2), 16) * (1 - amount))
  );
  return "#" + channels.map((channel) => channel.toString(16).padStart(2, "0")).join("");
};
const luminance = (hex) => {
  const channels = [1, 3, 5].map((offset) => parseInt(hex.slice(offset, offset + 2), 16) / 255);
  const linear = channels.map((channel) => channel <= 0.04045 ? channel / 12.92 : ((channel + 0.055) / 1.055) ** 2.4);
  return 0.2126 * linear[0] + 0.7152 * linear[1] + 0.0722 * linear[2];
};
const contrast = (foreground, background) => {
  const first = luminance(foreground);
  const second = luminance(background);
  return (Math.max(first, second) + 0.05) / (Math.min(first, second) + 0.05);
};
for (const [themeName, theme] of Object.entries(tokens.themes)) {
  for (const [brandName, brand] of Object.entries(tokens.brands)) {
    const colors = { ...theme.color, ...(brand.color ?? {}) };
    const checks = [
      ["foreground", "background", 4.5],
      ["foreground", "surface", 4.5],
      ["foreground", "surface-muted", 4.5],
      ["foreground", "surface-subtle", 4.5],
      ["foreground", "surface-hover", 4.5],
      ["foreground", "surface-selected", 4.5],
      ["foreground-secondary", "background", 4.5],
      ["foreground-secondary", "surface", 4.5],
      ["foreground-secondary", "surface-muted", 4.5],
      ["foreground-secondary", "surface-subtle", 4.5],
      ["foreground-secondary", "surface-hover", 4.5],
      ["foreground-secondary", "surface-selected", 4.5],
      ["foreground-tertiary", "background", 4.5],
      ["foreground-tertiary", "surface", 4.5],
      ["foreground-tertiary", "surface-muted", 4.5],
      ["foreground-tertiary", "surface-subtle", 4.5],
      ["foreground-tertiary", "surface-hover", 4.5],
      ["foreground-tertiary", "surface-selected", 4.5],
      ["on-primary", "primary", 4.5],
      ["on-primary", "primary-hover", 4.5],
      ["on-primary", "primary-active", 4.5],
      ["secondary-foreground", "secondary", 4.5],
      ["secondary-foreground", "secondary-hover", 4.5],
      ["secondary-foreground", "secondary-active", 4.5],
      ["on-success", "success", 4.5],
      ["on-warning", "warning", 4.5],
      ["on-danger", "danger", 4.5],
      ["focus", "background", 3],
      ["focus", "surface-hover", 3],
    ];
    for (const [foregroundRole, backgroundRole, minimum] of checks) {
      const foreground = toHex(colors[foregroundRole], colors);
      const background = toHex(colors[backgroundRole], colors);
      if (!foreground || !background) throw new Error(`Contrast check requires direct hex or primitive values: ${themeName}/${brandName} ${foregroundRole} on ${backgroundRole}`);
      const ratio = contrast(foreground, background);
      if (ratio < minimum) {
        throw new Error(`Contrast failure: ${themeName}/${brandName} ${foregroundRole} on ${backgroundRole} is ${ratio.toFixed(2)}:1; expected at least ${minimum}:1`);
      }
    }
  }
}

const kebab = (value) => value.replace(/[A-Z]/g, (letter) => "-" + letter.toLowerCase());
const variable = (group, key) => `--vds-${group}-${kebab(key)}`;
const primitive = (value) => value.startsWith("$")
  ? `var(--vds-primitive-color-${value.slice(1)})`
  : value;

const declarations = (group, values, transform = (value) => value) =>
  Object.entries(values).map(([key, value]) => `  ${variable(group, key)}: ${transform(value)};`).join("\n");

// Material 3 type roles and foundation tokens; values are shared across themes.
const m3Declarations = () => {
  const result = [];
  for (const [role, values] of Object.entries(tokens.m3.typography)) {
    const [size, lineHeight, weight, tracking] = values;
    result.push(`  --vds-m3-type-${role}-size: ${size};`, `  --vds-m3-type-${role}-line-height: ${lineHeight};`, `  --vds-m3-type-${role}-weight: ${weight};`, `  --vds-m3-type-${role}-tracking: ${tracking};`);
  }
  for (const group of ["shape", "motion", "state-layer"]) {
    result.push(declarations(`m3-${group}`, tokens.m3[group]));
  }
  for (const [group, values] of Object.entries(tokens.m3.elevation)) {
    result.push(declarations(`m3-elevation-${group}`, values));
  }
  return result.join("\n");
};

const defaultBrandDeclarations = (theme) =>
  ["primary", "primary-hover", "primary-active", "on-primary", "focus"]
    .map((key) => `  --vds-brand-default-${key}: ${primitive(theme.color[key])};`)
    .join("\n");

const lines = [
  "/* Generated from tokens/tokens.json. Do not edit this file directly. */",
  ":root {",
  "  color-scheme: light;",
  `  font-family: ${tokens.typography["font-family"].sans};`,
  declarations("primitive-color", tokens.primitives.color),
  m3Declarations(),
  declarations("m3-color", tokens.m3.color.light),
  declarations("color", tokens.themes.light.color, primitive),
  defaultBrandDeclarations(tokens.themes.light),
  declarations("typography-font-family", tokens.typography["font-family"]),
  declarations("typography-font-size", tokens.typography["font-size"]),
  declarations("typography-line-height", tokens.typography["line-height"]),
  declarations("typography-font-weight", tokens.typography["font-weight"]),
  declarations("spacing", tokens.spacing),
  declarations("sizing", tokens.sizing),
  declarations("radius", tokens.radius),
  declarations("border-width", tokens["border-width"]),
  declarations("opacity", tokens.opacity),
  declarations("interaction", tokens.interaction),
  declarations("motion", tokens.motion),
  declarations("elevation", tokens.elevation),
  declarations("z-index", tokens["z-index"]),
  declarations("breakpoint", tokens.breakpoints),
  "}",
  '[data-theme="light"] {',
  "  color-scheme: light;",
  declarations("color", tokens.themes.light.color, primitive),
  declarations("m3-color", tokens.m3.color.light),
  defaultBrandDeclarations(tokens.themes.light),
  "}",
  '[data-theme="dark"] {',
  "  color-scheme: dark;",
  declarations("m3-color", tokens.m3.color.dark),
  declarations("color", tokens.themes.dark.color, primitive),
  defaultBrandDeclarations(tokens.themes.dark),
  "}",
  '[data-brand="default"] {',
  "  --vds-color-primary: var(--vds-brand-default-primary);",
  "  --vds-color-primary-hover: var(--vds-brand-default-primary-hover);",
  "  --vds-color-primary-active: var(--vds-brand-default-primary-active);",
  "  --vds-color-on-primary: var(--vds-brand-default-on-primary);",
  "  --vds-color-focus: var(--vds-brand-default-focus);",
  "}",
  ...Object.entries(tokens.brands).filter(([name]) => name !== "default").map(([name, brand]) =>
    `[data-brand="${name}"] {\n${declarations("color", brand.color, primitive)}\n}`
  ),
  ...Object.entries(tokens.brands).flatMap(([name, brand]) =>
    brand.m3 ? ["light", "dark"].map((themeName) => {
      const darkSemantic = themeName === "dark" ? [
        `  --vds-color-primary: ${brand.m3.dark.primary};`,
        `  --vds-color-primary-hover: color-mix(in srgb, ${brand.m3.dark.primary} 88%, white);`,
        `  --vds-color-primary-active: color-mix(in srgb, ${brand.m3.dark.primary} 76%, white);`,
        `  --vds-color-on-primary: ${brand.m3.dark["on-primary"]};`,
        `  --vds-color-focus: ${brand.m3.dark.primary};`,
      ].join("\\n") : "";
      return `[data-brand="${name}"][data-theme="${themeName}"] {\\n${declarations("m3-color", brand.m3[themeName])}${darkSemantic ? "\\n" + darkSemantic : ""}\\n}`;
    }) : []
  ),
  ":root, [data-theme], [data-brand] {",
  "  --ds-background: var(--vds-color-background);",
  "  --ds-surface: var(--vds-color-surface);",
  "  --ds-surface-muted: var(--vds-color-surface-muted);",
  "  --ds-surface-subtle: var(--vds-color-surface-subtle);",
  "  --ds-foreground: var(--vds-color-foreground);",
  "  --ds-foreground-secondary: var(--vds-color-foreground-secondary);",
  "  --ds-foreground-tertiary: var(--vds-color-foreground-tertiary);",
  "  --ds-border: var(--vds-color-border);",
  "  --ds-border-strong: var(--vds-color-border-strong);",
  "  --ds-primary: var(--vds-color-primary);",
  "  --ds-primary-hover: var(--vds-color-primary-hover);",
  "  --ds-on-primary: var(--vds-color-on-primary);",
  "  --ds-secondary: var(--vds-color-secondary);",
  "  --ds-secondary-hover: var(--vds-color-secondary-hover);",
  "  --ds-secondary-foreground: var(--vds-color-secondary-foreground);",
  "  --ds-focus: var(--vds-color-focus);",
  "  --ds-skeleton: var(--vds-color-skeleton);",
  "  --ds-success: var(--vds-color-success);",
  "  --ds-warning: var(--vds-color-warning);",
  "  --ds-danger: var(--vds-color-danger);",
  ...Object.keys(tokens.typography["font-size"]).map((key) => `  --font-size-${key}: var(--vds-typography-font-size-${key});`),
  "  --line-height-tight: var(--vds-typography-line-height-tight);",
  "  --line-height-snug: var(--vds-typography-line-height-snug);",
  "  --line-height-normal: var(--vds-typography-line-height-normal);",
  "  --line-height-relaxed: var(--vds-typography-line-height-relaxed);",
  "  --font-weight-regular: var(--vds-typography-font-weight-regular);",
  "  --font-weight-medium: var(--vds-typography-font-weight-medium);",
  "  --font-weight-semibold: var(--vds-typography-font-weight-semibold);",
  "  --font-weight-bold: var(--vds-typography-font-weight-bold);",
  "  --space-unit: var(--vds-spacing-1);",
  ...Object.keys(tokens.spacing).map((key) => `  --space-${key}: var(--vds-spacing-${key});`),
  "  --radius-control: var(--vds-radius-lg);",
  "  --radius-card: var(--vds-radius-xl);",
  "  --radius-pill: var(--vds-radius-full);",
  ...Object.keys(tokens.radius).map((key) => `  --ds-radius-${key}: var(--vds-radius-${key});`),
  ...Object.keys(tokens.motion).filter((key) => key.startsWith("duration-")).map((key) => `  --${key}: var(--vds-motion-${key});`),
  "  --elevation-raised: var(--vds-elevation-raised);",
  "  --elevation-overlay: var(--vds-elevation-overlay);",
  ...Object.keys(tokens.m3.elevation.tint).map((key) => `  --m3-surface-tint-${key}: color-mix(in srgb, var(--vds-m3-color-surface-tint) calc(var(--vds-m3-elevation-tint-${key}) * 100%), var(--vds-m3-color-surface));`),
  ...Object.keys(tokens["z-index"]).map((key) => `  --z-${key}: var(--vds-z-index-${key});`),
  "}",
  ":root, [data-theme][data-brand], [data-theme]:not([data-brand]) {",
  "  --vds-color-secondary: color-mix(in srgb, var(--vds-color-primary) 12%, var(--vds-color-surface));",
  "  --vds-color-secondary-hover: color-mix(in srgb, var(--vds-color-primary) 18%, var(--vds-color-surface));",
  "  --vds-color-secondary-active: color-mix(in srgb, var(--vds-color-primary) 24%, var(--vds-color-surface));",
  "  --vds-color-secondary-foreground: var(--vds-color-foreground);",
  "  --vds-color-focus: var(--vds-color-primary);",
  "  --vds-m3-color-primary: var(--vds-color-primary);",
  "  --vds-m3-color-on-primary: var(--vds-color-on-primary);",
  "  --vds-m3-color-primary-container: color-mix(in srgb, var(--vds-color-primary) 12%, var(--vds-color-surface));",
  "  --vds-m3-color-on-primary-container: var(--vds-color-foreground);",
  "  --vds-m3-color-secondary: var(--vds-color-primary);",
  "  --vds-m3-color-on-secondary: var(--vds-color-on-primary);",
  "  --vds-m3-color-secondary-container: color-mix(in srgb, var(--vds-color-primary) 12%, var(--vds-color-surface));",
  "  --vds-m3-color-on-secondary-container: var(--vds-color-foreground);",
  "  --vds-m3-color-tertiary: var(--vds-color-foreground-secondary);",
  "  --vds-m3-color-on-tertiary: var(--vds-color-surface);",
  "  --vds-m3-color-tertiary-container: var(--vds-color-surface-muted);",
  "  --vds-m3-color-on-tertiary-container: var(--vds-color-foreground);",
  "  --vds-m3-color-error: var(--vds-color-danger);",
  "  --vds-m3-color-on-error: var(--vds-color-on-danger);",
  "  --vds-m3-color-error-container: color-mix(in srgb, var(--vds-color-danger) 12%, var(--vds-color-surface));",
  "  --vds-m3-color-on-error-container: var(--vds-color-danger);",
  "  --vds-m3-color-background: var(--vds-color-background);",
  "  --vds-m3-color-on-background: var(--vds-color-foreground);",
  "  --vds-m3-color-surface: var(--vds-color-surface);",
  "  --vds-m3-color-on-surface: var(--vds-color-foreground);",
  "  --vds-m3-color-surface-variant: var(--vds-color-surface-muted);",
  "  --vds-m3-color-on-surface-variant: var(--vds-color-foreground-secondary);",
  "  --vds-m3-color-surface-dim: var(--vds-color-surface-subtle);",
  "  --vds-m3-color-surface-bright: var(--vds-color-surface);",
  "  --vds-m3-color-surface-container-lowest: var(--vds-color-surface);",
  "  --vds-m3-color-surface-container-low: var(--vds-color-surface-muted);",
  "  --vds-m3-color-surface-container: var(--vds-color-surface-muted);",
  "  --vds-m3-color-surface-container-high: var(--vds-color-surface-subtle);",
  "  --vds-m3-color-surface-container-highest: var(--vds-color-surface-subtle);",
  "  --vds-m3-color-outline: var(--vds-color-border-strong);",
  "  --vds-m3-color-outline-variant: var(--vds-color-border);",
  "  --vds-m3-color-inverse-surface: var(--vds-color-foreground);",
  "  --vds-m3-color-inverse-on-surface: var(--vds-color-background);",
  "  --vds-m3-color-inverse-primary: var(--vds-color-primary);",
  "  --vds-m3-color-surface-tint: var(--vds-color-primary);",
  "  --vds-m3-color-scrim: #000000;",
  "  --vds-m3-color-shadow: #000000;",
  "}",
  "@theme inline {",

  ...Object.keys(tokens.themes.light.color).map((name) => `  --color-${name}: var(--vds-color-${name});`),
  '  --font-sans: var(--vds-typography-font-family-sans);',
  ...Object.keys(tokens.typography["font-size"]).map((key) => `  --text-${key}: var(--vds-typography-font-size-${key});`),
  ...Object.keys(tokens.radius).map((key) => `  --radius-${key}: var(--vds-radius-${key});`),
  ...Object.keys(tokens.m3.elevation.shadow).map((key) => `  --shadow-m3-${key}: var(--vds-m3-elevation-shadow-${key});`),
  "}",
  ""
];

const output = lines.join("\n");
if (process.argv.includes("--check")) {
  let current = "";
  try { current = await readFile(outputPath, "utf8"); } catch {}
  if (current !== output) {
    let firstDifference = 0;
    while (firstDifference < Math.min(current.length, output.length) && current[firstDifference] === output[firstDifference]) firstDifference += 1;
    console.error(`Design token CSS is out of date (expected ${output.length} chars, found ${current.length}; first difference at ${firstDifference}).`);
    console.error("Expected: " + JSON.stringify(output.slice(firstDifference, firstDifference + 160)));
    console.error("Found:    " + JSON.stringify(current.slice(firstDifference, firstDifference + 160)));
    console.error("Run npm run tokens:build.");
    process.exitCode = 1;
  } else {
    console.log("Design token CSS is up to date.");
  }
} else {
  await writeFile(outputPath, output);
  console.log("Generated src/styles/tokens.css from tokens/tokens.json.");
}
