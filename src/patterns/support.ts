export const directoryRecords = [
  { id: "CUS-1048", name: "Aarav Mehta", email: "aarav.mehta@example.com", company: "Northstar Studio", role: "Workspace owner", status: "Active", joined: "12 Dec 2026", location: "Jaipur, India", notes: "Primary contact for the Northstar workspace. Interested in the enterprise plan and onboarding support." },
  { id: "CUS-1047", name: "Maya Sharma", email: "maya.sharma@example.com", company: "Brightside Labs", role: "Product lead", status: "Active", joined: "10 Dec 2026", location: "Pune, India", notes: "Leads the product team and manages three active projects." },
  { id: "CUS-1046", name: "Rohan Kapoor", email: "rohan.kapoor@example.com", company: "Fieldwork Co.", role: "Operations manager", status: "Pending", joined: "08 Dec 2026", location: "Delhi, India", notes: "Invitation sent. Waiting for the first sign-in to complete workspace setup." },
  { id: "CUS-1045", name: "Ishita Rao", email: "ishita.rao@example.com", company: "Monsoon Retail", role: "Finance admin", status: "Active", joined: "05 Dec 2026", location: "Mumbai, India", notes: "Manages billing, invoices and finance permissions." },
  { id: "CUS-1044", name: "Kabir Joshi", email: "kabir.joshi@example.com", company: "Common Ground", role: "Contributor", status: "Inactive", joined: "01 Dec 2026", location: "Bengaluru, India", notes: "Access is currently paused by a workspace administrator." },
];

export type BulkRecord = { id: string; name: string; email: string; role: string; status: "Active" | "Inactive" };

export const initialBulkRecords: BulkRecord[] = [
  { id: "USR-2048", name: "Aarav Mehta", email: "aarav@example.com", role: "Administrator", status: "Active" },
  { id: "USR-2047", name: "Maya Sharma", email: "maya@example.com", role: "Editor", status: "Active" },
  { id: "USR-2046", name: "Rohan Kapoor", email: "rohan@example.com", role: "Viewer", status: "Inactive" },
  { id: "USR-2045", name: "Ishita Rao", email: "ishita@example.com", role: "Editor", status: "Active" },
];

export type ImportRecord = { name: string; email: string; role: string };

export type ImportField = "name" | "email" | "role";

export function parseCsv(text: string): string[][] {
  text = text.replace(/^\uFEFF/, "");
  const rows: string[][] = [];
  let row: string[] = [];
  let cell = "";
  let quoted = false;
  for (let index = 0; index < text.length; index += 1) {
    const char = text[index];
    if (char === '"' && quoted && text[index + 1] === '"') {
      cell += '"';
      index += 1;
    } else if (char === '"' && !quoted && cell.length === 0) {
      quoted = true;
    } else if (char === '"' && quoted) {
      quoted = false;
    } else if (char === "," && !quoted) {
      row.push(cell.trim());
      cell = "";
    } else if ((char === "\n" || char === "\r") && !quoted) {
      if (char === "\r" && text[index + 1] === "\n") index += 1;
      row.push(cell.trim());
      if (row.some((value) => value.length > 0)) rows.push(row);
      row = [];
      cell = "";
    } else {
      cell += char;
    }
  }
  if (quoted) throw new Error("The CSV contains an unclosed quoted field.");
  row.push(cell.trim());
  if (row.some((value) => value.length > 0)) rows.push(row);
  return rows;
}

export function csvCell(value: string) {
  let firstCharacterIndex = 0;
  while (firstCharacterIndex < value.length && value.charCodeAt(firstCharacterIndex) <= 0x20) {
    firstCharacterIndex += 1;
  }
  const firstCharacter = value[firstCharacterIndex];
  const safeValue = firstCharacter && "=+-@".includes(firstCharacter) ? "'" + value : value;
  return '"' + safeValue.replace(/"/g, '""') + '"';
}

export function downloadCsv(filename: string, rows: string[][]) {
  const csv = rows.map((row) => row.map(csvCell).join(",")).join("\r\n");
  const url = URL.createObjectURL(new Blob(["\uFEFF", csv], { type: "text/csv;charset=utf-8" }));
  const anchor = document.createElement("a");
  anchor.href = url;
  anchor.download = filename;
  document.body.appendChild(anchor);
  anchor.click();
  anchor.remove();
  window.setTimeout(() => URL.revokeObjectURL(url), 1000);
}

export type ManagedRole = { id: string; name: string; description: string; permissions: string[]; system: boolean };

export const permissionGroups = [
  { label: "Workspace", items: [{ id: "workspace.view", label: "View workspace" }, { id: "workspace.settings", label: "Manage workspace settings" }, { id: "team.manage", label: "Manage team members" }] },
  { label: "Content", items: [{ id: "content.view", label: "View content" }, { id: "content.create", label: "Create and edit content" }, { id: "content.delete", label: "Delete content" }] },
  { label: "Reports", items: [{ id: "reports.view", label: "View reports" }, { id: "reports.export", label: "Export reports" }] },
];

export const allPermissionIds = permissionGroups.flatMap((group) => group.items.map((item) => item.id));

export const initialManagedRoles: ManagedRole[] = [
  { id: "owner", name: "Owner", description: "Full workspace access. This role cannot be edited.", permissions: allPermissionIds, system: true },
  { id: "admin", name: "Administrator", description: "Manage workspace operations and team access.", permissions: allPermissionIds.filter((id) => id !== "workspace.settings"), system: true },
  { id: "editor", name: "Editor", description: "Create and maintain workspace content.", permissions: ["workspace.view", "content.view", "content.create", "reports.view"], system: true },
  { id: "viewer", name: "Viewer", description: "Read-only access to workspace content and reports.", permissions: ["workspace.view", "content.view", "reports.view"], system: true },
];

export type SettingsSection = "profile" | "workspace" | "notifications" | "security";

export type SettingsValues = { name: string; email: string; workspace: string; timezone: string; productUpdates: boolean; weeklyDigest: boolean };

export const initialSettings: SettingsValues = {
  name: "Alex Morgan",
  email: "alex.morgan@example.com",
  workspace: "Northstar Studio",
  timezone: "Asia/Kolkata",
  productUpdates: true,
  weeklyDigest: false,
};

export type MemberRecord = { id: number; name: string; email: string; role: string; status: "Active" | "Suspended" };
