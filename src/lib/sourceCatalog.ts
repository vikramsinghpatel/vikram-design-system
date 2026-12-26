/// <reference types="vite/client" />
import { collectImportDeclarations, stripDesignSystemUiImports } from "./sourceExtraction.mjs";

export type SourceFile = { path: string; content: string };
export type SourceBundleFile = SourceFile;
export type SourceBundle = { files: SourceBundleFile[] };
type SourceLoader = () => Promise<string>;

const componentFiles = import.meta.glob<string>("../components/ui/**/*.tsx", { query: "?raw", import: "default" }) as Record<string, SourceLoader>;
const templateIds = new Set(["portal", "dashboard", "records", "settings", "login", "register", "otp-verification", "forgot-password", "reset-password", "email-verification", "mfa-challenge", "invite-acceptance"]);
const templateFiles = import.meta.glob<string>("../pages/{AuthenticationTemplates,DashboardTemplate,PortalTemplate,RecordsTemplate,SettingsTemplate}.tsx", { query: "?raw", import: "default" }) as Record<string, SourceLoader>;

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
  const name = componentNames[id] ?? toPascalCase(id);
  const declaration = new RegExp(`export\\s+(?:function|const|class)\\s+${name}\\b`);
  const entries = Object.entries(componentFiles).filter(([path]) => !path.endsWith("/index.tsx"));
  const preferred = entries.filter(([path]) => path.endsWith(`/${name}.tsx`));
  const remaining = entries.filter(([path]) => !path.endsWith(`/${name}.tsx`));
  for (const [path, load] of [...preferred, ...remaining]) {
    const content = await load();
    if (declaration.test(content)) return { path: normalizePath(path), content: extractComponentSource(content, name) };
  }
  return null;
}

export async function getTemplateSource(id: string): Promise<SourceFile | null> {
  if (!templateIds.has(id)) return null;
  if (id === "portal") {
    const entry = Object.entries(templateFiles).find(([path]) => path.endsWith("/PortalTemplate.tsx"));
    return entry ? { path: normalizePath(entry[0]), content: await entry[1]() } : null;
  }
  if (id === "dashboard") {
    const entry = Object.entries(templateFiles).find(([path]) => path.endsWith("/DashboardTemplate.tsx"));
    return entry ? { path: normalizePath(entry[0]), content: await entry[1]() } : null;
  }
  if (id === "records" || id === "settings") {
    const filename = id === "records" ? "/RecordsTemplate.tsx" : "/SettingsTemplate.tsx";
    const entry = Object.entries(templateFiles).find(([path]) => path.endsWith(filename));
    return entry ? { path: normalizePath(entry[0]), content: await entry[1]() } : null;
  }
  const match = Object.entries(templateFiles).find(([path]) => path.endsWith("/AuthenticationTemplates.tsx"));
  if (!match) return null;
  const source = await match[1]();
  const names: Record<string, string> = {
    login: "LoginTemplate", register: "RegisterTemplate", "otp-verification": "OtpVerificationTemplate",
    "forgot-password": "ForgotPasswordTemplate", "reset-password": "ResetPasswordTemplate",
    "email-verification": "EmailVerificationTemplate", "mfa-challenge": "MfaChallengeTemplate",
    "invite-acceptance": "InviteAcceptanceTemplate",
  };
  const content = extractComponentSource(source, names[id]);
  return content ? { path: normalizePath(match[0]), content } : null;
}

export async function getSourceBundle(source: SourceFile): Promise<SourceBundle> {
  return { files: [{ ...source, content: stripDesignSystemUiImports(source.content) }] };
}
