/// <reference types="vite/client" />
import type { PatternId } from "../patterns/catalog";
type SourceFile = { path: string; content: string };

const componentFiles = import.meta.glob("../components/ui/**/*.tsx", {
  query: "?raw",
  import: "default",
  eager: true,
}) as Record<string, string>;

const patternFiles = import.meta.glob("../patterns/modules/*.tsx", {
  query: "?raw",
  import: "default",
  eager: true,
}) as Record<string, string>;

const componentNames: Record<string, string> = {
  "alert-dialog": "AlertDialog",
  "avatar-group": "AvatarGroup",
  "command-palette": "CommandPalette",
  "date-picker": "DatePicker",
  "date-range-picker": "DateRangePicker",
  "dropdown-menu": "DropdownMenu",
  "empty-state": "EmptyState",
  "file-upload": "FileUpload",
  "icon-button": "IconButton",
  "multi-select": "MultiSelect",
  "radio-group": "RadioGroup",
  "search-input": "SearchInput",
  "time-picker": "TimePicker",
  "toggle-group": "ToggleGroup",
};

const patternFilesById: Record<PatternId, string> = {
  "dashboard-overview": "dashboard-overview-pattern.tsx",
  "searchable-directory": "searchable-directory-pattern.tsx",
  "data-table-toolbar": "data-table-toolbar-pattern.tsx",
  "form-validation": "create-edit-form-pattern.tsx",
  "preference-controls": "preference-controls-pattern.tsx",
  "invite-team": "invite-team-pattern.tsx",
  "notification-center": "notification-center-pattern.tsx",
  "empty-state-recovery": "empty-state-recovery-pattern.tsx",
  "list-detail": "list-detail-pattern.tsx",
  "bulk-actions": "bulk-actions-pattern.tsx",
  "import-export": "import-export-pattern.tsx",
  "role-permissions": "role-permissions-pattern.tsx",
  "checkout-flow": "checkout-flow.tsx",
  "onboarding-checklist": "onboarding-flow.tsx",
  "pricing-comparison": "pricing-comparison.tsx",
  "support-inbox": "support-inbox.tsx",
  "approval-workflow": "approval-workflow.tsx",
  "file-upload": "file-upload-flow.tsx",
  "activity-feed": "activity-feed.tsx",
  "settings-layout": "settings-layout-pattern.tsx",
  "user-management": "user-management-pattern.tsx",
  "audit-log": "audit-log-pattern.tsx",
  "api-key-management": "api-key-management-pattern.tsx",
  "billing-invoices": "billing-invoices-pattern.tsx",
  "usage-limits": "usage-limits-pattern.tsx",
  "workspace-switcher": "workspace-switcher-pattern.tsx",
  "session-management": "session-management-pattern.tsx",
  "integration-connections": "integration-connections-pattern.tsx",
  "webhook-delivery": "webhook-delivery-pattern.tsx",
  "privacy-requests": "privacy-requests-pattern.tsx",
  "kanban-board": "kanban-board-pattern.tsx",
  "product-catalogue": "product-catalogue-pattern.tsx",
  "help-center": "help-center-pattern.tsx",
};

function toPascalCase(value: string) {
  return value.split("-").map((part) => part.charAt(0).toUpperCase() + part.slice(1)).join("");
}

function normalizePath(path: string) {
  return path.replace(/^\.\.\//, "src/");
}

export function getComponentSource(id: string): SourceFile | null {
  const name = componentNames[id] ?? toPascalCase(id);
  const declaration = new RegExp(`export\\s+(?:function|const|class)\\s+${name}\\b`);
  const match = Object.entries(componentFiles).find(([path, content]) =>
    !path.endsWith("/index.tsx") && declaration.test(content),
  );
  return match ? { path: normalizePath(match[0]), content: match[1] } : null;
}

export function getPatternSource(id: string): SourceFile | null {
  const filename = Object.prototype.hasOwnProperty.call(patternFilesById, id)
    ? patternFilesById[id as PatternId]
    : `${id}.tsx`;
  const match = Object.entries(patternFiles).find(([path]) => path.endsWith(`/${filename}`));
  return match ? { path: normalizePath(match[0]), content: match[1] } : null;
}

export function getLocalSourceImports(content: string) {
  return Array.from(content.matchAll(/from\s+["'](\.{1,2}\/[^"']+)["']/g), (match) => match[1]);
}
