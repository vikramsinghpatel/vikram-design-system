/// <reference types="vite/client" />
import type { PatternId } from "../patterns/catalog";

export type SourceFile = { path: string; content: string };
export type SourceBundleFile = SourceFile;
export type SourceBundle = { files: SourceBundleFile[] };
type SourceLoader = () => Promise<string>;

const componentFiles = import.meta.glob<string>("../components/ui/**/*.tsx", { query: "?raw", import: "default" }) as Record<string, SourceLoader>;
const patternFiles = {
  ...import.meta.glob<string>("../patterns/modules/*.tsx", { query: "?raw", import: "default" }),
  ...import.meta.glob<string>("../components/MarketingPatterns.tsx", { query: "?raw", import: "default" }),
} as Record<string, SourceLoader>;
const templateIds = new Set(["portal", "dashboard", "login", "register", "otp-verification", "forgot-password", "reset-password", "email-verification", "mfa-challenge", "invite-acceptance"]);
const templateFiles = import.meta.glob<string>("../pages/{AuthenticationTemplates,DashboardTemplate,PortalTemplate}.tsx", { query: "?raw", import: "default" }) as Record<string, SourceLoader>;

const componentNames: Record<string, string> = {
  "alert-dialog": "AlertDialog", "avatar-group": "AvatarGroup", "command-palette": "CommandPalette",
  "date-picker": "DatePicker", "date-range-picker": "DateRangePicker", "dropdown-menu": "DropdownMenu",
  "empty-state": "EmptyState", "file-upload": "FileUpload", "icon-button": "IconButton",
  "multi-select": "MultiSelect", "radio-group": "RadioGroup", "search-input": "SearchInput",
  "time-picker": "TimePicker", "toggle-group": "ToggleGroup",
};
const patternFilesById: Record<PatternId, string> = {
  "dashboard-overview": "dashboard-overview-pattern.tsx", "searchable-directory": "searchable-directory-pattern.tsx",
  "data-table-toolbar": "data-table-toolbar-pattern.tsx", "form-validation": "create-edit-form-pattern.tsx",
  "preference-controls": "preference-controls-pattern.tsx", "invite-team": "invite-team-pattern.tsx",
  "notification-center": "notification-center-pattern.tsx", "empty-state-recovery": "empty-state-recovery-pattern.tsx",
  "list-detail": "list-detail-pattern.tsx", "bulk-actions": "bulk-actions-pattern.tsx", "import-export": "import-export-pattern.tsx",
  "role-permissions": "role-permissions-pattern.tsx", "checkout-flow": "checkout-flow.tsx",
  "onboarding-checklist": "onboarding-flow.tsx", "pricing-comparison": "pricing-comparison.tsx",
  "support-inbox": "support-inbox.tsx", "approval-workflow": "approval-workflow.tsx", "file-upload": "file-upload-flow.tsx",
  "activity-feed": "activity-feed.tsx", "settings-layout": "settings-layout-pattern.tsx",
  "user-management": "user-management-pattern.tsx", "audit-log": "audit-log-pattern.tsx",
  "api-key-management": "api-key-management-pattern.tsx", "billing-invoices": "billing-invoices-pattern.tsx",
  "usage-limits": "usage-limits-pattern.tsx", "workspace-switcher": "workspace-switcher-pattern.tsx",
  "session-management": "session-management-pattern.tsx", "integration-connections": "integration-connections-pattern.tsx",
  "webhook-delivery": "webhook-delivery-pattern.tsx", "privacy-requests": "privacy-requests-pattern.tsx",
  "kanban-board": "kanban-board-pattern.tsx", "product-catalogue": "product-catalogue-pattern.tsx",
  "help-center": "help-center-pattern.tsx",
  "marketing-hero": "MarketingPatterns.tsx", "product-hero-split": "MarketingPatterns.tsx",
  "ecosystem-grid": "MarketingPatterns.tsx", "feature-story": "MarketingPatterns.tsx",
  "capability-grid": "MarketingPatterns.tsx", "pricing-plans": "MarketingPatterns.tsx",
  "security-trust": "MarketingPatterns.tsx", "logo-cloud": "MarketingPatterns.tsx",
  "feature-grid": "MarketingPatterns.tsx", "testimonial-section": "MarketingPatterns.tsx",
  "faq-section": "MarketingPatterns.tsx", "cta-band": "MarketingPatterns.tsx",
  "contact-form": "MarketingPatterns.tsx", "multi-column-footer": "MarketingPatterns.tsx",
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

  const imports = source.split("\n").filter((line) => line.startsWith("import "));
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

export async function getPatternSource(id: string): Promise<SourceFile | null> {
  const filename = Object.prototype.hasOwnProperty.call(patternFilesById, id) ? patternFilesById[id as PatternId] : `${id}.tsx`;
  const match = Object.entries(patternFiles).find(([path]) => path.endsWith(`/${filename}`));
  return match ? { path: normalizePath(match[0]), content: await match[1]() } : null;
}

function extractFunction(source: string, start: number) {
  const signatureEnd = source.indexOf(") {", start);
  if (signatureEnd < 0) return "";
  const opening = signatureEnd + 2;
  let depth = 0;
  let quote = "";
  let escaped = false;
  for (let index = opening; index < source.length; index += 1) {
    const char = source[index];
    if (quote) {
      if (escaped) escaped = false;
      else if (char === "\\") escaped = true;
      else if (char === quote) quote = "";
      continue;
    }
    if (char === "\"" || char === "'" || char === "`") { quote = char; continue; }
    if (char === "{") depth += 1;
    if (char === "}") {
      depth -= 1;
      if (depth === 0) return source.slice(start, index + 1);
    }
  }
  return "";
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
  const match = Object.entries(templateFiles).find(([path]) => path.endsWith("/AuthenticationTemplates.tsx"));
  if (!match) return null;
  const source = await match[1]();
  const names: Record<string, string> = {
    login: "LoginTemplate", register: "RegisterTemplate", "otp-verification": "OtpVerificationTemplate",
    "forgot-password": "ForgotPasswordTemplate", "reset-password": "ResetPasswordTemplate",
    "email-verification": "EmailVerificationTemplate", "mfa-challenge": "MfaChallengeTemplate",
    "invite-acceptance": "InviteAcceptanceTemplate",
  };
  const name = names[id];
  const helper = extractFunction(source, source.indexOf("function AuthScreen("));
  const template = extractFunction(source, source.indexOf(`export function ${name}(`));
  if (!helper || !template) return { path: normalizePath(match[0]), content: source };
  const imports = source.split("\n").filter((line) => line.startsWith("import ") && !line.includes("../components/"));
  const types = source.split("\n").filter((line) => line.startsWith("export type AuthLoginMethod") || line.startsWith("type AuthMode"));
  return { path: normalizePath(match[0]), content: [...imports, "", ...types, "", helper, "", template].join("\n") };
}

export async function getSourceBundle(source: SourceFile): Promise<SourceBundle> {
  const content = source.content
    .split("\n")
    .filter((line) => !/^import .*from ["'](?:\.{1,2}\/)+(?:components\/[^"']+|ui|(?:actions|data-display|feedback|forms|layout|loading|navigation|overlays)\/[^"']+)["'];?$/.test(line))
    .join("\n");
  return { files: [{ ...source, content }] };
}
