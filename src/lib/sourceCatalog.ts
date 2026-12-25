/// <reference types="vite/client" />
import type { PatternId } from "../patterns/catalog";

export type SourceFile = { path: string; content: string };
export type SourceBundleFile = SourceFile;
export type SourceImportIssue = { from: string; request: string };
export type SourceBundle = { files: SourceBundleFile[]; unresolvedImports: SourceImportIssue[] };
type SourceLoader = () => Promise<string>;

const componentFiles = import.meta.glob<string>("../components/ui/**/*.tsx", { query: "?raw", import: "default" }) as Record<string, SourceLoader>;
const patternFiles = {
  ...import.meta.glob<string>("../patterns/modules/*.tsx", { query: "?raw", import: "default" }),
  ...import.meta.glob<string>("../components/MarketingPatterns.tsx", { query: "?raw", import: "default" }),
} as Record<string, SourceLoader>;
const dependencyFiles = import.meta.glob<string>("../**/*.{ts,tsx,js,jsx,css,json,svg}", {
  query: "?raw",
  import: "default",
}) as Record<string, SourceLoader>;

const templateIds = new Set(["login", "register", "otp-verification", "forgot-password", "reset-password", "email-verification", "mfa-challenge", "invite-acceptance"]);
const templateFiles = import.meta.glob<string>("../pages/AuthenticationTemplates.tsx", { query: "?raw", import: "default" }) as Record<string, SourceLoader>;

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

export async function getComponentSource(id: string): Promise<SourceFile | null> {
  const name = componentNames[id] ?? toPascalCase(id);
  const declaration = new RegExp(`export\\s+(?:function|const|class)\\s+${name}\\b`);
  const entries = Object.entries(componentFiles).filter(([path]) => !path.endsWith("/index.tsx"));
  const preferred = entries.filter(([path]) => path.endsWith(`/${name}.tsx`));
  const remaining = entries.filter(([path]) => !path.endsWith(`/${name}.tsx`));
  for (const [path, load] of [...preferred, ...remaining]) {
    const content = await load();
    if (declaration.test(content)) return { path: normalizePath(path), content };
  }
  return null;
}

export async function getPatternSource(id: string): Promise<SourceFile | null> {
  const filename = Object.prototype.hasOwnProperty.call(patternFilesById, id) ? patternFilesById[id as PatternId] : `${id}.tsx`;
  const match = Object.entries(patternFiles).find(([path]) => path.endsWith(`/${filename}`));
  return match ? { path: normalizePath(match[0]), content: await match[1]() } : null;
}

export async function getTemplateSource(id: string): Promise<SourceFile | null> {
  if (!templateIds.has(id)) return null;
  const match = Object.entries(templateFiles).find(([path]) => path.endsWith("/AuthenticationTemplates.tsx"));
  return match ? { path: normalizePath(match[0]), content: await match[1]() } : null;
}

function resolveLocalImport(fromPath: string, request: string, available: Record<string, SourceLoader>) {
  const parts = fromPath.split("/");
  parts.pop();
  for (const segment of request.split("/")) {
    if (segment === "." || !segment) continue;
    if (segment === "..") parts.pop();
    else parts.push(segment);
  }
  const base = parts.join("/");
  const candidates = [base, `${base}.ts`, `${base}.tsx`, `${base}.js`, `${base}.jsx`, `${base}.css`, `${base}.json`, `${base}.svg`, `${base}/index.ts`, `${base}/index.tsx`, `${base}/index.js`, `${base}/index.jsx`, `${base}/index.css`, `${base}/index.json`];
  return candidates.find((candidate) => available[candidate] !== undefined);
}

export async function getSourceBundle(source: SourceFile): Promise<SourceBundle> {
  const available = Object.fromEntries(Object.entries(dependencyFiles).map(([path, load]) => [normalizePath(path), load])) as Record<string, SourceLoader>;
  const files = new Map<string, string>([[source.path, source.content]]);
  const queue = [source.path];
  const unresolvedImports: SourceImportIssue[] = [];

  while (queue.length) {
    const current = queue.shift()!;
    const content = files.get(current);
    if (!content) continue;
    const requests = [...content.matchAll(/(?:from\s*|import\s*(?:\(\s*)?)["']([^"']+)["']/g)].map((match) => match[1]);
    for (const request of requests) {
      if (!request.startsWith(".")) continue;
      const resolved = resolveLocalImport(current, request, available);
      if (!resolved) {
        unresolvedImports.push({ from: current, request });
        continue;
      }
      if (files.has(resolved)) continue;
      const dependency = await available[resolved]();
      files.set(resolved, dependency);
      queue.push(resolved);
    }
  }

  const tokenPath = "src/styles/tokens.css";
  if (available[tokenPath] && !files.has(tokenPath)) files.set(tokenPath, await available[tokenPath]());
  return {
    files: [...files.entries()]
      .sort(([a], [b]) => a === source.path ? -1 : b === source.path ? 1 : a.localeCompare(b))
      .map(([path, content]) => ({ path, content })),
    unresolvedImports: [...new Map(unresolvedImports.map((issue) => [`${issue.from}:${issue.request}`, issue])).values()],
  };
}
