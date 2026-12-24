import { useState, type FormEvent, type ReactNode } from "react";
import { useParams } from "react-router-dom";
import { Badge, Button, Card, Input, Progress, Select, Switch, AlertDialog } from "./ui";

function PatternFrame({ id, title, description, children }: { id: string; title: string; description: string; children: ReactNode }) {
  const { patternId } = useParams();
  if (patternId !== id) return null;
  return <article className="rounded-xl border border-border bg-surface p-5">
    <header className="mb-5"><h2 className="text-sm font-semibold">{title}</h2><p className="mt-1 text-xs leading-5 text-foreground-secondary">{description}</p></header>
    {children}
  </article>;
}


const directoryRecords = [
  { id: "CUS-1048", name: "Aarav Mehta", email: "aarav.mehta@example.com", company: "Northstar Studio", role: "Workspace owner", status: "Active", joined: "12 Dec 2026", location: "Jaipur, India", notes: "Primary contact for the Northstar workspace. Interested in the enterprise plan and onboarding support." },
  { id: "CUS-1047", name: "Maya Sharma", email: "maya.sharma@example.com", company: "Brightside Labs", role: "Product lead", status: "Active", joined: "10 Dec 2026", location: "Pune, India", notes: "Leads the product team and manages three active projects." },
  { id: "CUS-1046", name: "Rohan Kapoor", email: "rohan.kapoor@example.com", company: "Fieldwork Co.", role: "Operations manager", status: "Pending", joined: "08 Dec 2026", location: "Delhi, India", notes: "Invitation sent. Waiting for the first sign-in to complete workspace setup." },
  { id: "CUS-1045", name: "Ishita Rao", email: "ishita.rao@example.com", company: "Monsoon Retail", role: "Finance admin", status: "Active", joined: "05 Dec 2026", location: "Mumbai, India", notes: "Manages billing, invoices and finance permissions." },
  { id: "CUS-1044", name: "Kabir Joshi", email: "kabir.joshi@example.com", company: "Common Ground", role: "Contributor", status: "Inactive", joined: "01 Dec 2026", location: "Bengaluru, India", notes: "Access is currently paused by a workspace administrator." },
];

function ListDetailPattern() {
  const [query, setQuery] = useState("");
  const [status, setStatus] = useState("all");
  const [selectedId, setSelectedId] = useState(directoryRecords[0].id);
  const [showLoading, setShowLoading] = useState(false);
  const [showEmpty, setShowEmpty] = useState(false);
  const filtered = directoryRecords.filter((record) =>
    (status === "all" || record.status.toLowerCase() === status) &&
    `${record.name} ${record.company} ${record.email} ${record.id}`.toLowerCase().includes(query.toLowerCase())
  );
  const selected = filtered.find((record) => record.id === selectedId) ?? filtered[0];

  return <div className="space-y-3">
    <div className="flex flex-col gap-2 sm:flex-row">
      <div className="min-w-0 flex-1"><Input label="Search records" placeholder="Name, company or ID…" value={query} onChange={(event) => { setQuery(event.target.value); setShowEmpty(false); }} /></div>
      <div className="sm:w-40"><Select label="Status" value={status} onChange={(event) => setStatus(event.target.value)} options={[{label:"All statuses",value:"all"},{label:"Active",value:"active"},{label:"Pending",value:"pending"},{label:"Inactive",value:"inactive"}]} /></div>
    </div>
    <div className="flex flex-wrap items-center justify-between gap-2">
      <p className="text-[11px] text-foreground-secondary">{showEmpty ? "No records available" : `${filtered.length} records`}</p>
      <div className="flex gap-2">
        <Button size="sm" variant="outline" onClick={() => setShowLoading((value) => !value)} aria-pressed={showLoading}>{showLoading ? "Hide loading" : "Show loading"}</Button>
        <Button size="sm" variant="outline" onClick={() => { setShowEmpty((value) => !value); setShowLoading(false); }}>{showEmpty ? "Show records" : "Show empty state"}</Button>
      </div>
    </div>
    <div className="grid min-h-[300px] overflow-hidden rounded-lg border border-border md:grid-cols-[minmax(220px,0.85fr)_minmax(0,1.4fr)]" aria-busy={showLoading}>
      <section aria-label="Customer records" className="border-b border-border md:border-b-0 md:border-r">
        <div className="border-b border-border bg-surface-muted px-3 py-2"><h3 className="text-xs font-semibold">Customers</h3></div>
        {showLoading ? <div role="status" aria-label="Loading records" className="space-y-3 p-3">{[1,2,3,4].map((item) => <div key={item} className="animate-pulse space-y-2"><div className="h-3 w-2/3 rounded bg-surface-muted" /><div className="h-2 w-1/2 rounded bg-surface-muted" /></div>)}</div>
        : showEmpty || !filtered.length ? <div className="p-4 text-center"><p className="text-xs font-medium">No records found</p><p className="mt-1 text-[11px] text-foreground-secondary">Try another search or clear the filters.</p><Button size="sm" variant="ghost" className="mt-2" onClick={() => { setQuery(""); setStatus("all"); setShowEmpty(false); }}>Clear filters</Button></div>
        : <ul className="divide-y divide-border">{filtered.map((record) => <li key={record.id}><button type="button" aria-pressed={selected?.id === record.id} onClick={() => setSelectedId(record.id)} className={`w-full px-3 py-3 text-left transition-colors hover:bg-surface-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-focus ${selected?.id === record.id ? "bg-surface-muted" : ""}`}><span className="flex items-center justify-between gap-2"><span className="truncate text-xs font-medium">{record.name}</span><Badge tone={record.status === "Active" ? "success" : record.status === "Pending" ? "warning" : "neutral"}>{record.status}</Badge></span><span className="mt-1 block truncate text-[11px] text-foreground-secondary">{record.company}</span><span className="mt-1 block text-[10px] text-foreground-tertiary">{record.id}</span></button></li>)}</ul>}
      </section>
      <section aria-label="Record details" aria-live="polite" className="min-w-0">
        <div className="border-b border-border bg-surface-muted px-3 py-2"><h3 className="text-xs font-semibold">Details</h3></div>
        {showLoading ? <div className="space-y-3 p-4" aria-hidden="true"><div className="h-5 w-1/3 animate-pulse rounded bg-surface-muted" /><div className="h-3 w-2/3 animate-pulse rounded bg-surface-muted" /><div className="mt-6 h-20 animate-pulse rounded bg-surface-muted" /></div>
        : showEmpty || !selected ? <div className="flex min-h-56 items-center justify-center p-5 text-center"><div><p className="text-xs font-medium">Select a record</p><p className="mt-1 text-[11px] text-foreground-secondary">Choose a customer from the list to view their details.</p></div></div>
        : <div className="space-y-4 p-4">
          <div className="flex flex-wrap items-start justify-between gap-3"><div><p className="text-sm font-semibold">{selected.name}</p><p className="mt-1 text-xs text-foreground-secondary">{selected.role} · {selected.company}</p></div><Badge tone={selected.status === "Active" ? "success" : selected.status === "Pending" ? "warning" : "neutral"}>{selected.status}</Badge></div>
          <dl className="grid gap-3 sm:grid-cols-2"><div><dt className="text-[10px] text-foreground-tertiary">Customer ID</dt><dd className="mt-1 text-xs font-medium">{selected.id}</dd></div><div><dt className="text-[10px] text-foreground-tertiary">Joined</dt><dd className="mt-1 text-xs font-medium">{selected.joined}</dd></div><div><dt className="text-[10px] text-foreground-tertiary">Email</dt><dd className="mt-1 break-all text-xs font-medium"><a className="underline underline-offset-2" href={`mailto:${selected.email}`}>{selected.email}</a></dd></div><div><dt className="text-[10px] text-foreground-tertiary">Location</dt><dd className="mt-1 text-xs font-medium">{selected.location}</dd></div></dl>
          <div className="border-t border-border pt-3"><h4 className="text-xs font-semibold">Notes</h4><p className="mt-1 text-xs leading-5 text-foreground-secondary">{selected.notes}</p></div>
          <div className="flex flex-wrap gap-2"><Button size="sm" onClick={() => window.location.href = `mailto:${selected.email}`}>Contact customer</Button><Button size="sm" variant="outline" onClick={() => setSelectedId(directoryRecords[(directoryRecords.findIndex((record) => record.id === selected.id) + 1) % directoryRecords.length].id)}>Next record</Button></div>
        </div>}
      </section>
    </div>
    <p className="text-[10px] text-foreground-tertiary">On smaller screens, the list and details stack vertically. Select a record to update the detail panel.</p>
  </div>;
}


type BulkRecord = { id: string; name: string; email: string; role: string; status: "Active" | "Inactive" };

const initialBulkRecords: BulkRecord[] = [
  { id: "USR-2048", name: "Aarav Mehta", email: "aarav@example.com", role: "Administrator", status: "Active" },
  { id: "USR-2047", name: "Maya Sharma", email: "maya@example.com", role: "Editor", status: "Active" },
  { id: "USR-2046", name: "Rohan Kapoor", email: "rohan@example.com", role: "Viewer", status: "Inactive" },
  { id: "USR-2045", name: "Ishita Rao", email: "ishita@example.com", role: "Editor", status: "Active" },
];

function BulkActionsPattern() {
  const [records, setRecords] = useState(initialBulkRecords);
  const [selected, setSelected] = useState<string[]>([]);
  const [confirmDelete, setConfirmDelete] = useState(false);
  const [message, setMessage] = useState("");
  const allSelected = records.length > 0 && selected.length === records.length;
  const toggleRecord = (id: string, checked: boolean) => {
    setSelected((current) => checked ? [...current, id] : current.filter((item) => item !== id));
    setMessage("");
  };
  const toggleAll = (checked: boolean) => {
    setSelected(checked ? records.map((record) => record.id) : []);
    setMessage("");
  };
  const updateStatus = (status: "Active" | "Inactive") => {
    setRecords((current) => current.map((record) => selected.includes(record.id) ? { ...record, status } : record));
    setMessage(`${selected.length} ${selected.length === 1 ? "user" : "users"} ${status.toLowerCase()}.`);
    setSelected([]);
  };
  const deleteSelected = () => {
    const count = selected.length;
    setRecords((current) => current.filter((record) => !selected.includes(record.id)));
    setSelected([]);
    setConfirmDelete(false);
    setMessage(`${count} ${count === 1 ? "user" : "users"} deleted from this demo.`);
  };
  const reset = () => { setRecords(initialBulkRecords); setSelected([]); setMessage("Demo records restored."); };

  return <div className="space-y-3">
    <div className="flex flex-wrap items-center justify-between gap-2">
      <p className="text-xs text-foreground-secondary">{records.length} users</p>
      <Button size="sm" variant="outline" onClick={reset}>Reset demo</Button>
    </div>
    <div className="overflow-hidden rounded-lg border border-border">
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-border bg-surface-muted px-3 py-2.5">
        <label className="flex items-center gap-2 text-xs font-medium"><input type="checkbox" aria-label="Select all users" checked={allSelected} onChange={(event) => toggleAll(event.currentTarget.checked)} className="size-4 accent-primary" />Select all</label>
        <span className="text-[11px] text-foreground-secondary" aria-live="polite">{selected.length} selected</span>
      </div>
      {selected.length > 0 && <div className="flex flex-wrap items-center gap-2 border-b border-border px-3 py-2" aria-label="Bulk actions">
        <span className="mr-auto text-[11px] font-medium">With selected:</span>
        <Button size="sm" variant="outline" onClick={() => updateStatus("Active")}>Activate</Button>
        <Button size="sm" variant="outline" onClick={() => updateStatus("Inactive")}>Deactivate</Button>
        <Button size="sm" variant="destructive" onClick={() => setConfirmDelete(true)}>Delete</Button>
        <Button size="sm" variant="ghost" onClick={() => toggleAll(false)}>Clear</Button>
      </div>}
      <ul className="divide-y divide-border">
        {records.map((record) => <li key={record.id} className="flex flex-wrap items-center gap-3 px-3 py-3">
          <input type="checkbox" aria-label={`Select ${record.name}`} checked={selected.includes(record.id)} onChange={(event) => toggleRecord(record.id, event.currentTarget.checked)} className="size-4 shrink-0 accent-primary" />
          <div className="min-w-0 flex-1"><p className="truncate text-xs font-medium">{record.name}</p><p className="mt-0.5 truncate text-[11px] text-foreground-secondary">{record.email} · {record.id}</p></div>
          <span className="hidden text-xs text-foreground-secondary sm:block">{record.role}</span>
          <Badge tone={record.status === "Active" ? "success" : "neutral"}>{record.status}</Badge>
        </li>)}
        {!records.length && <li className="p-6 text-center"><p className="text-xs font-medium">No users remaining</p><p className="mt-1 text-[11px] text-foreground-secondary">Reset the demo to restore the sample records.</p></li>}
      </ul>
    </div>
    {message && <p role="status" className="rounded-md bg-surface-muted p-3 text-xs text-foreground-secondary">{message}</p>}
    <p className="text-[10px] text-foreground-tertiary">Selection and bulk updates are local demo interactions; no real user accounts are changed.</p>
    <AlertDialog open={confirmDelete} onClose={() => setConfirmDelete(false)} onConfirm={deleteSelected} title={`Delete ${selected.length} ${selected.length === 1 ? "user" : "users"}?`} description="This removes the selected sample records from this demo. This action cannot be undone until you reset the demo." confirmLabel="Delete users" tone="destructive" />
  </div>;
}


type ImportRecord = { name: string; email: string; role: string };
type ImportField = "name" | "email" | "role";

function parseCsv(text: string): string[][] {
  const rows: string[][] = [];
  let row: string[] = [];
  let cell = "";
  let quoted = false;
  for (let index = 0; index < text.length; index += 1) {
    const char = text[index];
    if (char === '"' && quoted && text[index + 1] === '"') { cell += '"'; index += 1; }
    else if (char === '"') quoted = !quoted;
    else if (char === "," && !quoted) { row.push(cell.trim()); cell = ""; }
    else if ((char === "\n" || char === "\r") && !quoted) {
      if (char === "\r" && text[index + 1] === "\n") index += 1;
      row.push(cell.trim());
      if (row.some((value) => value.length > 0)) rows.push(row);
      row = [];
      cell = "";
    } else cell += char;
  }
  row.push(cell.trim());
  if (row.some((value) => value.length > 0)) rows.push(row);
  return rows;
}

function csvCell(value: string) {
  return '"' + value.replace(/"/g, '""') + '"';
}

function downloadCsv(filename: string, rows: string[][]) {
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

function ImportExportPattern() {
  const [records, setRecords] = useState<ImportRecord[]>([
    { name: "Aarav Mehta", email: "aarav@example.com", role: "Administrator" },
    { name: "Maya Sharma", email: "maya@example.com", role: "Editor" },
    { name: "Rohan Kapoor", email: "rohan@example.com", role: "Viewer" },
  ]);
  const [headers, setHeaders] = useState<string[]>([]);
  const [rows, setRows] = useState<string[][]>([]);
  const [mapping, setMapping] = useState<Record<ImportField, string>>({ name: "name", email: "email", role: "role" });
  const [fileName, setFileName] = useState("");
  const [message, setMessage] = useState("");
  const [imported, setImported] = useState(false);

  const preview = rows.map((row, index) => {
    const getValue = (field: ImportField) => {
      const column = headers.indexOf(mapping[field]);
      return column >= 0 ? (row[column] ?? "").trim() : "";
    };
    const record = { name: getValue("name"), email: getValue("email"), role: getValue("role") };
    const errors = [
      !record.name ? "Name is required" : "",
      !record.email ? "Email is required" : !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(record.email) ? "Email is invalid" : "",
      !record.role ? "Role is required" : "",
    ].filter(Boolean);
    return { ...record, index, errors };
  });
  const validRows = preview.filter((row) => row.errors.length === 0);
  const invalidRows = preview.filter((row) => row.errors.length > 0);

  const handleFile = async (file?: File) => {
    if (!file) return;
    if (!file.name.toLowerCase().endsWith(".csv")) { setMessage("Choose a .csv file to continue."); return; }
    const parsed = parseCsv(await file.text());
    if (parsed.length < 2) { setMessage("The CSV needs a header row and at least one data row."); return; }
    const nextHeaders = parsed[0].map((header) => header.trim());
    if (!nextHeaders.length || nextHeaders.every((header) => !header)) { setMessage("The CSV header row is empty."); return; }
    setHeaders(nextHeaders);
    setRows(parsed.slice(1));
    setMapping({
      name: nextHeaders.find((header) => ["name", "full_name", "fullname", "full name"].includes(header.trim().toLowerCase())) ?? nextHeaders[0] ?? "",
      email: nextHeaders.find((header) => header.toLowerCase() === "email") ?? nextHeaders[1] ?? "",
      role: nextHeaders.find((header) => header.toLowerCase() === "role") ?? nextHeaders[2] ?? "",
    });
    setFileName(file.name);
    setImported(false);
    setMessage("");
  };

  const importValidRows = () => {
    const additions = validRows.map(({ name, email, role }) => ({ name, email, role }));
    setRecords((current) => [...current, ...additions]);
    setImported(true);
    setMessage(`${additions.length} records imported. ${invalidRows.length} invalid rows were skipped.`);
  };

  const resetImport = () => {
    setHeaders([]);
    setRows([]);
    setFileName("");
    setImported(false);
    setMessage("");
  };

  return <div className="space-y-4">
    <section aria-labelledby="import-heading" className="space-y-3">
      <div className="flex flex-wrap items-start justify-between gap-2">
        <div><h3 id="import-heading" className="text-xs font-semibold">Import records</h3><p className="mt-1 text-[11px] text-foreground-secondary">Upload a CSV, map its columns and validate rows before importing.</p></div>
        <Button size="sm" variant="outline" onClick={() => downloadCsv("records-import-template.csv", [["name", "email", "role"], ["Neha Verma", "neha@example.com", "Editor"]])}>Download sample CSV</Button>
      </div>
      <label className="flex cursor-pointer flex-col items-center rounded-lg border border-dashed border-border bg-surface px-4 py-5 text-center hover:bg-surface-muted focus-within:outline-2 focus-within:outline-focus">
        <span aria-hidden="true" className="material-symbols-rounded text-2xl text-foreground-secondary">upload_file</span>
        <span className="mt-2 text-xs font-medium">Choose CSV file</span>
        <span className="mt-1 text-[11px] text-foreground-secondary">CSV format · headers required</span>
        <input aria-label="Choose CSV file" type="file" accept=".csv,text/csv" className="sr-only" onChange={(event) => { void handleFile(event.currentTarget.files?.[0]); }} />
      </label>
      {fileName && <p className="text-[11px] text-foreground-secondary">Selected: <span className="font-medium text-foreground">{fileName}</span></p>}
      {rows.length > 0 && !imported && <div className="space-y-3 rounded-lg border border-border p-3">
        <div className="flex flex-wrap items-center justify-between gap-2"><h4 className="text-xs font-semibold">Map columns</h4><span className="text-[10px] text-foreground-secondary">{rows.length} rows detected</span></div>
        <div className="grid gap-2 sm:grid-cols-3">
          {(["name", "email", "role"] as ImportField[]).map((field) => <label key={field} className="space-y-1 text-[11px] font-medium capitalize">{field}<select aria-label={`Map ${field} column`} value={mapping[field]} onChange={(event) => setMapping((current) => ({ ...current, [field]: event.target.value }))} className="h-9 w-full rounded-md border border-border bg-surface px-2 text-xs"><option value="">Do not map</option>{headers.map((header) => <option key={header} value={header}>{header}</option>)}</select></label>)}
        </div>
        <div className="overflow-x-auto rounded-md border border-border">
          <table className="w-full min-w-[480px] text-left text-[11px]">
            <thead className="bg-surface-muted"><tr><th className="px-2 py-2 font-medium">Row</th><th className="px-2 py-2 font-medium">Name</th><th className="px-2 py-2 font-medium">Email</th><th className="px-2 py-2 font-medium">Role</th><th className="px-2 py-2 font-medium">Validation</th></tr></thead>
            <tbody className="divide-y divide-border">{preview.map((row) => <tr key={row.index}><td className="px-2 py-2 tabular-nums">{row.index + 1}</td><td className="px-2 py-2">{row.name || "—"}</td><td className="px-2 py-2">{row.email || "—"}</td><td className="px-2 py-2">{row.role || "—"}</td><td className="px-2 py-2">{row.errors.length ? <span className="text-danger">{row.errors.join(", ")}</span> : <span className="text-success">Valid</span>}</td></tr>)}</tbody>
          </table>
        </div>
        <div className="flex flex-wrap items-center justify-between gap-2"><p className="text-[11px] text-foreground-secondary"><span className="font-medium text-success">{validRows.length} valid</span> · <span className="font-medium text-danger">{invalidRows.length} invalid</span></p><div className="flex gap-2"><Button size="sm" variant="outline" onClick={resetImport}>Cancel</Button><Button size="sm" disabled={!validRows.length} onClick={importValidRows}>Import {validRows.length} valid rows</Button></div></div>
      </div>}
      {imported && <div className="flex flex-wrap items-center justify-between gap-2 rounded-lg border border-success/30 bg-surface-muted p-3"><p className="text-xs font-medium">Import complete</p><Button size="sm" variant="outline" onClick={resetImport}>Import another file</Button></div>}
    </section>
    <section aria-labelledby="export-heading" className="space-y-3 border-t border-border pt-4">
      <div className="flex flex-wrap items-center justify-between gap-2"><div><h3 id="export-heading" className="text-xs font-semibold">Export records</h3><p className="mt-1 text-[11px] text-foreground-secondary">Download the current records as a CSV file.</p></div><Button size="sm" onClick={() => downloadCsv("records-export.csv", [["name", "email", "role"], ...records.map((record) => [record.name, record.email, record.role])])}>Export CSV</Button></div>
      <div className="overflow-hidden rounded-md border border-border">
        <div className="grid grid-cols-3 bg-surface-muted px-3 py-2 text-[10px] font-medium text-foreground-secondary"><span>Name</span><span>Email</span><span>Role</span></div>
        {records.map((record, index) => <div key={record.email + index} className="grid grid-cols-3 gap-2 border-t border-border px-3 py-2 text-[11px]"><span className="truncate">{record.name}</span><span className="truncate">{record.email}</span><span className="truncate">{record.role}</span></div>)}
        <p className="border-t border-border px-3 py-2 text-[10px] text-foreground-tertiary">{records.length} records available to export</p>
      </div>
    </section>
    {message && <p role="status" className="rounded-md bg-surface-muted p-3 text-xs text-foreground-secondary">{message}</p>}
    <p className="text-[10px] text-foreground-tertiary">This is a browser-only demo. Imports update this preview's local state; no server or database is connected.</p>
  </div>;
}


type ManagedRole = { id: string; name: string; description: string; permissions: string[]; system: boolean };

const permissionGroups = [
  { label: "Workspace", items: [{ id: "workspace.view", label: "View workspace" }, { id: "workspace.settings", label: "Manage workspace settings" }, { id: "team.manage", label: "Manage team members" }] },
  { label: "Content", items: [{ id: "content.view", label: "View content" }, { id: "content.create", label: "Create and edit content" }, { id: "content.delete", label: "Delete content" }] },
  { label: "Reports", items: [{ id: "reports.view", label: "View reports" }, { id: "reports.export", label: "Export reports" }] },
];

const allPermissionIds = permissionGroups.flatMap((group) => group.items.map((item) => item.id));
const initialManagedRoles: ManagedRole[] = [
  { id: "owner", name: "Owner", description: "Full workspace access. This role cannot be edited.", permissions: allPermissionIds, system: true },
  { id: "admin", name: "Administrator", description: "Manage workspace operations and team access.", permissions: allPermissionIds.filter((id) => id !== "workspace.settings"), system: true },
  { id: "editor", name: "Editor", description: "Create and maintain workspace content.", permissions: ["workspace.view", "content.view", "content.create", "reports.view"], system: true },
  { id: "viewer", name: "Viewer", description: "Read-only access to workspace content and reports.", permissions: ["workspace.view", "content.view", "reports.view"], system: true },
];

function RolePermissionsPattern() {
  const [roles, setRoles] = useState(initialManagedRoles);
  const [selectedId, setSelectedId] = useState("editor");
  const [draftPermissions, setDraftPermissions] = useState<string[]>(initialManagedRoles[2].permissions);
  const [newRoleName, setNewRoleName] = useState("");
  const [message, setMessage] = useState("");
  const selectedRole = roles.find((role) => role.id === selectedId) ?? roles[0];
  const isLocked = !selectedRole || selectedRole.id === "owner";
  const selectRole = (role: ManagedRole) => {
    setSelectedId(role.id);
    setDraftPermissions(role.permissions);
    setMessage("");
  };
  const togglePermission = (permissionId: string, checked: boolean) => {
    setDraftPermissions((current) => checked ? [...current, permissionId] : current.filter((id) => id !== permissionId));
    setMessage("");
  };
  const savePermissions = () => {
    if (!selectedRole || isLocked) return;
    setRoles((current) => current.map((role) => role.id === selectedId ? { ...role, permissions: draftPermissions } : role));
    setMessage(`Permissions saved for ${selectedRole.name}.`);
  };
  const createRole = () => {
    const name = newRoleName.trim();
    if (!name || roles.some((role) => role.name.toLowerCase() === name.toLowerCase())) {
      setMessage(name ? "A role with this name already exists." : "Enter a role name.");
      return;
    }
    const role = { id: `custom-${Date.now()}`, name, description: "Custom role. Configure access for this team.", permissions: ["workspace.view"], system: false };
    setRoles((current) => [...current, role]);
    setSelectedId(role.id);
    setDraftPermissions(role.permissions);
    setNewRoleName("");
    setMessage(`${name} role created. Configure permissions and save.`);
  };
  const deleteRole = () => {
    if (!selectedRole || selectedRole.system) return;
    const nextRoles = roles.filter((role) => role.id !== selectedId);
    setRoles(nextRoles);
    setSelectedId("editor");
    setDraftPermissions(nextRoles.find((role) => role.id === "editor")?.permissions ?? []);
    setMessage(`${selectedRole.name} role removed from this demo.`);
  };

  if (!selectedRole) return null;
  return <div className="space-y-4">
    <div className="grid gap-4 md:grid-cols-[minmax(170px,0.75fr)_minmax(0,1.6fr)]">
      <section aria-label="Roles" className="space-y-3">
        <div className="flex items-center justify-between gap-2"><h3 className="text-xs font-semibold">Roles <span className="font-normal text-foreground-tertiary">({roles.length})</span></h3></div>
        <ul className="space-y-1">
          {roles.map((role) => <li key={role.id}><button type="button" aria-pressed={role.id === selectedId} onClick={() => selectRole(role)} className={`flex w-full items-center justify-between gap-2 rounded-md px-3 py-2 text-left text-xs focus-visible:outline-2 focus-visible:outline-focus ${role.id === selectedId ? "bg-surface-muted font-semibold text-foreground" : "text-foreground-secondary hover:bg-surface-muted"}`}><span className="truncate">{role.name}</span>{role.system && <span className="text-[9px] font-normal text-foreground-tertiary">Default</span>}</button></li>)}
        </ul>
        <div className="space-y-2 border-t border-border pt-3">
          <label className="block text-[11px] font-medium" htmlFor="new-role-name">Create a role</label>
          <input id="new-role-name" value={newRoleName} onChange={(event) => setNewRoleName(event.target.value)} placeholder="e.g. Billing manager" className="h-9 w-full rounded-md border border-border bg-surface px-3 text-xs focus-visible:outline-2 focus-visible:outline-focus" />
          <Button size="sm" variant="outline" className="w-full" onClick={createRole}>Add role</Button>
        </div>
      </section>
      <section aria-label={`${selectedRole.name} permissions`} className="min-w-0 space-y-3">
        <div className="flex flex-wrap items-start justify-between gap-2">
          <div><div className="flex items-center gap-2"><h3 className="text-xs font-semibold">{selectedRole.name}</h3>{selectedRole.system && <Badge>Default role</Badge>}</div><p className="mt-1 text-[11px] text-foreground-secondary">{selectedRole.description}</p></div>
          <Badge tone="info">{draftPermissions.length} of {allPermissionIds.length} enabled</Badge>
        </div>
        {permissionGroups.map((group) => <fieldset key={group.label} disabled={isLocked} className="rounded-lg border border-border">
          <legend className="px-2 text-[11px] font-semibold">{group.label}</legend>
          <div className="divide-y divide-border px-3">
            {group.items.map((permission) => <label key={permission.id} className="flex cursor-pointer items-center justify-between gap-3 py-2.5 text-xs">
              <span>{permission.label}</span>
              <input type="checkbox" aria-label={permission.label} checked={draftPermissions.includes(permission.id)} disabled={isLocked} onChange={(event) => togglePermission(permission.id, event.currentTarget.checked)} className="size-4 shrink-0 accent-primary" />
            </label>)}
          </div>
        </fieldset>)}
        <div className="flex flex-wrap items-center justify-between gap-2">
          {selectedRole.system ? <p className="text-[10px] text-foreground-tertiary">Default roles are protected in this demo.</p> : <Button size="sm" variant="outline" onClick={deleteRole}>Delete role</Button>}
          <Button size="sm" onClick={savePermissions} disabled={isLocked}>Save permissions</Button>
        </div>
      </section>
    </div>
    {message && <p role="status" className="rounded-md bg-surface-muted p-3 text-xs text-foreground-secondary">{message}</p>}
    <p className="text-[10px] text-foreground-tertiary">Demo only: role and permission changes stay in local component state. No users, APIs or production access rules are changed.</p>
  </div>;
}

function CheckoutFlow() {
  const [step, setStep] = useState(1);
  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [address, setAddress] = useState("");
  const [delivery, setDelivery] = useState("standard");
  const [payment, setPayment] = useState("card");
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [confirmed, setConfirmed] = useState(false);

  const deliveryFee = delivery === "express" ? 99 : 0;
  const total = 2499 + deliveryFee;
  const validateDelivery = () => {
    const next: Record<string, string> = {};
    if (!fullName.trim()) next.fullName = "Enter the recipient name.";
    if (!email.trim()) next.email = "Enter an email address.";
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) next.email = "Enter a valid email address.";
    if (!address.trim()) next.address = "Enter a delivery address.";
    setErrors(next);
    return Object.keys(next).length === 0;
  };
  const continueToPayment = () => {
    if (validateDelivery()) setStep(2);
  };

  if (confirmed) return <div className="rounded-lg border border-success/30 bg-surface-muted p-5 text-center" role="status">
    <span aria-hidden="true" className="material-symbols-rounded text-3xl text-success">check_circle</span>
    <h3 className="mt-2 text-sm font-semibold">Order preview confirmed</h3>
    <p className="mt-1 text-xs text-foreground-secondary">This demo has completed the checkout flow. No payment was processed.</p>
    <Button className="mt-4" size="sm" variant="outline" onClick={() => { setConfirmed(false); setStep(1); }}>Start another checkout</Button>
  </div>;

  const steps = ["Delivery", "Payment", "Review"];
  return <div className="space-y-4">
    <nav aria-label="Checkout steps">
      <ol className="grid grid-cols-3 gap-2">
        {steps.map((label, index) => {
          const number = index + 1;
          const complete = number < step;
          const current = number === step;
          return <li key={label}>
            <button type="button" disabled={number > step} aria-current={current ? "step" : undefined} onClick={() => { if (complete) setStep(number); }} className="flex w-full items-center gap-2 rounded-md text-left disabled:cursor-default">
              <span className={"flex size-7 shrink-0 items-center justify-center rounded-full text-xs " + (current || complete ? "bg-primary text-on-primary" : "bg-surface-muted text-foreground-secondary")}>{complete ? "✓" : number}</span>
              <span className={"text-xs " + (current ? "font-semibold text-foreground" : "text-foreground-secondary")}>{label}</span>
            </button>
          </li>;
        })}
      </ol>
    </nav>
    <Progress value={step / 3 * 100} label="Checkout progress" showValue={false} />
    {step === 1 && <section aria-labelledby="checkout-delivery-heading" className="space-y-3">
      <div><h3 id="checkout-delivery-heading" className="text-xs font-semibold">Delivery details</h3><p className="mt-1 text-[11px] text-foreground-secondary">Where should we send your order?</p></div>
      <div className="grid gap-3 sm:grid-cols-2">
        <Input label="Recipient name" value={fullName} error={errors.fullName} autoComplete="name" onChange={(event) => { setFullName(event.target.value); setErrors((current) => ({ ...current, fullName: "" })); }} />
        <Input label="Email address" type="email" value={email} error={errors.email} autoComplete="email" onChange={(event) => { setEmail(event.target.value); setErrors((current) => ({ ...current, email: "" })); }} />
      </div>
      <Input label="Delivery address" value={address} error={errors.address} autoComplete="street-address" onChange={(event) => { setAddress(event.target.value); setErrors((current) => ({ ...current, address: "" })); }} />
      <Select label="Delivery speed" value={delivery} onChange={(event) => setDelivery(event.target.value)} options={[{label:"Standard · Free",value:"standard"},{label:"Express · ₹99",value:"express"}]} />
      {Object.values(errors).some(Boolean) && <p role="alert" className="text-xs text-danger">Complete the highlighted delivery fields to continue.</p>}
      <div className="flex justify-end"><Button size="sm" onClick={continueToPayment}>Continue to payment</Button></div>
    </section>}
    {step === 2 && <section aria-labelledby="checkout-payment-heading" className="space-y-3">
      <div><h3 id="checkout-payment-heading" className="text-xs font-semibold">Payment method</h3><p className="mt-1 text-[11px] text-foreground-secondary">Choose how you would like to pay. This is a demonstration only.</p></div>
      <Select label="Payment option" value={payment} onChange={(event) => setPayment(event.target.value)} options={[{label:"Credit or debit card ·•••• 4242",value:"card"},{label:"UPI",value:"upi"},{label:"Cash on delivery",value:"cod"}]} />
      <Card variant="subtle"><p className="text-xs font-medium">Delivery summary</p><p className="mt-1 text-xs text-foreground-secondary">{fullName} · {address}</p><p className="mt-1 text-xs text-foreground-secondary">{email}</p></Card>
      <div className="flex justify-between gap-2"><Button size="sm" variant="outline" onClick={() => setStep(1)}>Back</Button><Button size="sm" onClick={() => setStep(3)}>Review order</Button></div>
    </section>}
    {step === 3 && <section aria-labelledby="checkout-review-heading" className="space-y-3">
      <div><h3 id="checkout-review-heading" className="text-xs font-semibold">Review your order</h3><p className="mt-1 text-[11px] text-foreground-secondary">Check the details before confirming this demo order.</p></div>
      <Card variant="subtle">
        <div className="flex items-center justify-between"><p className="text-xs font-semibold">Delivery</p><Button size="sm" variant="ghost" onClick={() => setStep(1)}>Edit</Button></div>
        <p className="text-xs">{fullName}</p><p className="text-xs text-foreground-secondary">{email}</p><p className="text-xs text-foreground-secondary">{address}</p><p className="mt-1 text-xs text-foreground-secondary">{delivery === "express" ? "Express delivery" : "Standard delivery"}</p>
        <div className="mt-3 flex items-center justify-between border-t border-border pt-3"><p className="text-xs font-semibold">Payment</p><Button size="sm" variant="ghost" onClick={() => setStep(2)}>Edit</Button></div>
        <p className="text-xs text-foreground-secondary">{payment === "card" ? "Card ending in 4242" : payment === "upi" ? "UPI" : "Cash on delivery"}</p>
        <div className="mt-3 space-y-2 border-t border-border pt-3 text-xs"><div className="flex justify-between"><span>Subtotal</span><span>₹2,499</span></div><div className="flex justify-between"><span>Delivery</span><span>{deliveryFee ? "₹99" : "Free"}</span></div><div className="flex justify-between border-t border-border pt-2 text-sm font-semibold"><span>Total</span><span>₹{total.toLocaleString("en-IN")}</span></div></div>
      </Card>
      <div className="flex justify-between gap-2"><Button size="sm" variant="outline" onClick={() => setStep(2)}>Back</Button><Button size="sm" onClick={() => setConfirmed(true)}>Confirm order preview</Button></div>
    </section>}
  </div>;
}

function OnboardingFlow() {
  const [done, setDone] = useState(["profile"]);
  const tasks = [{id:"profile",label:"Complete your profile",detail:"Add your name and profile photo."},{id:"team",label:"Invite your team",detail:"Bring collaborators into your workspace."},{id:"project",label:"Create a project",detail:"Give your team a place to get started."},{id:"connect",label:"Connect an integration",detail:"Bring your existing tools together."}];
  return <div className="space-y-4"><div className="flex items-center justify-between"><div><p className="text-xs font-semibold">Workspace setup</p><p className="mt-1 text-[11px] text-foreground-secondary">{done.length} of {tasks.length} steps completed</p></div><Badge tone="success">{Math.round(done.length / tasks.length * 100)}%</Badge></div><Progress value={done.length / tasks.length * 100} label="Setup progress" showValue={false} /><div className="divide-y divide-border rounded-lg border border-border">{tasks.map((task) => <label key={task.id} className="flex cursor-pointer items-start gap-3 p-3"><input type="checkbox" aria-label={task.label} checked={done.includes(task.id)} onChange={(event) => setDone((items) => event.currentTarget.checked ? [...items, task.id] : items.filter((id) => id !== task.id))} className="mt-0.5 size-4 accent-primary" /><span className="min-w-0"><span className="block text-xs font-medium">{task.label}</span><span className="mt-1 block text-[11px] text-foreground-secondary">{task.detail}</span></span></label>)}</div></div>;
}

function PricingComparison() {
  const [annual, setAnnual] = useState(true);
  const plans = [{name:"Starter",price:annual ? "₹499" : "₹599",features:["Up to 3 team members","Basic analytics","Email support"]},{name:"Growth",price:annual ? "₹1,499" : "₹1,799",features:["Unlimited team members","Advanced analytics","Priority support"]},{name:"Scale",price:annual ? "₹3,999" : "₹4,799",features:["Custom permissions","Dedicated success manager","SLA support"]}];
  return <div className="space-y-4"><div className="flex items-center justify-between"><p className="text-xs text-foreground-secondary">Choose a billing period</p><Switch checked={annual} onChange={setAnnual} label="Annual billing" /></div><div className="grid gap-3 md:grid-cols-3">{plans.map((plan, i) => <Card key={plan.name} variant={i === 1 ? "elevated" : "subtle"}><p className="text-xs font-semibold">{plan.name}</p><p className="mt-3 text-2xl font-semibold">{plan.price}<span className="text-xs font-normal text-foreground-secondary"> /mo</span></p><p className="mt-1 text-[10px] text-foreground-tertiary">per workspace</p><ul className="my-4 space-y-2">{plan.features.map((feature) => <li key={feature} className="flex gap-2 text-[11px] text-foreground-secondary"><span className="material-symbols-rounded text-sm text-success">check</span>{feature}</li>)}</ul><Button className="w-full" size="sm" variant={i === 1 ? "primary" : "outline"}>Choose {plan.name}</Button></Card>)}</div></div>;
}

function SupportInbox() {
  const [filter, setFilter] = useState("open");
  const tickets = [{id:"#4821",subject:"Unable to update billing details",person:"Maya Sharma",status:"Open",time:"12 min ago"},{id:"#4819",subject:"Need help with team permissions",person:"Aarav Mehta",status:"Pending",time:"1 hour ago"},{id:"#4815",subject:"Invoice download issue",person:"Ishita Rao",status:"Resolved",time:"Yesterday"}];
  const filtered = tickets.filter((ticket) => filter === "all" || ticket.status.toLowerCase() === filter);
  return <div className="space-y-3"><div className="flex flex-wrap items-center justify-between gap-2"><p className="text-xs font-semibold">Support requests</p><Select label="Ticket status" hideLabel value={filter} onChange={(e) => setFilter(e.target.value)} options={[{label:"Open",value:"open"},{label:"Pending",value:"pending"},{label:"Resolved",value:"resolved"},{label:"All tickets",value:"all"}]} /></div><div className="divide-y divide-border rounded-lg border border-border">{filtered.map((ticket) => <div key={ticket.id} className="flex flex-wrap items-center justify-between gap-3 p-3"><div><p className="text-xs font-medium">{ticket.subject}</p><p className="mt-1 text-[11px] text-foreground-secondary">{ticket.id} · {ticket.person} · {ticket.time}</p></div><Badge tone={ticket.status === "Open" ? "warning" : ticket.status === "Resolved" ? "success" : "neutral"}>{ticket.status}</Badge></div>)}{!filtered.length && <p className="p-5 text-center text-xs text-foreground-secondary">No tickets in this view.</p>}</div></div>;
}

function ApprovalWorkflow() {
  const [status, setStatus] = useState("Pending review");
  return <div className="space-y-4"><Card variant="subtle"><div className="flex items-start justify-between gap-3"><div><p className="text-xs font-semibold">Purchase request · PR-1048</p><p className="mt-1 text-[11px] text-foreground-secondary">Submitted by Maya Sharma · 23 Dec 2026</p></div><Badge tone={status === "Approved" ? "success" : status === "Rejected" ? "danger" : "warning"}>{status}</Badge></div><div className="mt-4 grid grid-cols-2 gap-3"><div><p className="text-[10px] text-foreground-tertiary">Requested amount</p><p className="mt-1 text-lg font-semibold">₹48,500</p></div><div><p className="text-[10px] text-foreground-tertiary">Department</p><p className="mt-1 text-sm font-medium">Operations</p></div></div></Card><div className="flex flex-wrap gap-2"><Button size="sm" onClick={() => setStatus("Approved")} disabled={status === "Approved"}>Approve request</Button><Button size="sm" variant="outline" onClick={() => setStatus("Rejected")} disabled={status === "Rejected"}>Reject</Button><Button size="sm" variant="ghost" onClick={() => setStatus("Pending review")}>Reset</Button></div></div>;
}

function FileUploadFlow() {
  const [files, setFiles] = useState<string[]>([]);
  return <div className="space-y-3"><label className="flex cursor-pointer flex-col items-center rounded-lg border border-dashed border-border px-5 py-8 text-center hover:bg-surface-muted"><span className="material-symbols-rounded text-2xl text-foreground-secondary">upload_file</span><span className="mt-2 text-xs font-medium">Choose files to upload</span><span className="mt-1 text-[11px] text-foreground-secondary">PDF, PNG or JPG · up to 10 MB</span><input className="sr-only" type="file" multiple accept=".pdf,.png,.jpg,.jpeg" onChange={(e) => setFiles((current) => [...current, ...Array.from(e.target.files ?? []).map((file) => file.name)])} /></label>{files.map((file, index) => <div key={file + index} className="flex items-center justify-between rounded-md border border-border px-3 py-2"><span className="truncate text-xs">{file}</span><button type="button" aria-label={"Remove " + file} onClick={() => setFiles((items) => items.filter((_, i) => i !== index))} className="text-foreground-tertiary hover:text-danger"><span className="material-symbols-rounded text-base">close</span></button></div>)}</div>;
}

function ActivityFeed() {
  const entries = [{icon:"person_add",title:"Maya joined the workspace",detail:"Team · 10 minutes ago"},{icon:"edit",title:"Project brief was updated",detail:"Website redesign · 1 hour ago"},{icon:"task_alt",title:"Homepage review completed",detail:"Website redesign · Yesterday"},{icon:"payments",title:"Invoice #INV-2048 was paid",detail:"Billing · Yesterday"}];
  return <ol className="space-y-4">{entries.map((entry, index) => <li key={entry.title} className="flex gap-3"><span className="flex size-8 shrink-0 items-center justify-center rounded-full bg-surface-muted"><span className="material-symbols-rounded text-base text-foreground-secondary">{entry.icon}</span></span><div className="min-w-0 flex-1"><p className="text-xs font-medium">{entry.title}</p><p className="mt-1 text-[11px] text-foreground-secondary">{entry.detail}</p></div>{index === 0 && <Badge tone="info">New</Badge>}</li>)}</ol>;
}


type SettingsSection = "profile" | "workspace" | "notifications" | "security";
type SettingsValues = { name: string; email: string; workspace: string; timezone: string; productUpdates: boolean; weeklyDigest: boolean };

const initialSettings: SettingsValues = {
  name: "Alex Morgan",
  email: "alex.morgan@example.com",
  workspace: "Northstar Studio",
  timezone: "Asia/Kolkata",
  productUpdates: true,
  weeklyDigest: false,
};

function SettingsLayoutPattern() {
  const [section, setSection] = useState<SettingsSection>("profile");
  const [saved, setSaved] = useState(initialSettings);
  const [draft, setDraft] = useState(initialSettings);
  const [message, setMessage] = useState("");
  const isDirty = Object.keys(saved).some((key) => saved[key as keyof SettingsValues] !== draft[key as keyof SettingsValues]);
  const sections: { id: SettingsSection; label: string; description: string }[] = [
    { id: "profile", label: "Profile", description: "Manage your personal details and contact information." },
    { id: "workspace", label: "Workspace", description: "Update your workspace identity and regional preferences." },
    { id: "notifications", label: "Notifications", description: "Choose which product updates you receive." },
    { id: "security", label: "Security", description: "Review account security settings and sign-in guidance." },
  ];
  const current = sections.find((item) => item.id === section)!;
  const update = <K extends keyof SettingsValues>(key: K, value: SettingsValues[K]) => {
    setDraft((previous) => ({ ...previous, [key]: value }));
    setMessage("");
  };
  const save = () => {
    setSaved(draft);
    setMessage("Settings saved successfully.");
  };
  const cancel = () => {
    setDraft(saved);
    setMessage("Unsaved changes discarded.");
  };
  const changeSection = (next: SettingsSection) => {
    if (isDirty && !window.confirm("Discard unsaved changes before leaving this section?")) return;
    if (isDirty) setDraft(saved);
    setSection(next);
    setMessage("");
  };

  return <div className="space-y-4">
    <div className="grid gap-4 md:grid-cols-[180px_minmax(0,1fr)]">
      <nav aria-label="Settings sections" className="flex gap-1 overflow-x-auto md:flex-col md:overflow-visible">
        {sections.map((item) => <button key={item.id} type="button" aria-current={section === item.id ? "page" : undefined} onClick={() => changeSection(item.id)} className={`shrink-0 rounded-md px-3 py-2 text-left text-xs focus-visible:outline-2 focus-visible:outline-focus ${section === item.id ? "bg-surface-muted font-semibold text-foreground" : "text-foreground-secondary hover:bg-surface-muted"}`}>{item.label}</button>)}
      </nav>
      <section aria-labelledby="settings-section-title" className="min-w-0 rounded-lg border border-border p-4">
        <header className="border-b border-border pb-3">
          <h3 id="settings-section-title" className="text-sm font-semibold">{current.label}</h3>
          <p className="mt-1 text-xs text-foreground-secondary">{current.description}</p>
        </header>
        {section === "profile" && <div className="max-w-lg space-y-3 py-4">
          <label className="block space-y-1 text-xs font-medium">Full name<input value={draft.name} onChange={(event) => update("name", event.target.value)} className="h-9 w-full rounded-md border border-border bg-surface px-3 font-normal focus-visible:outline-2 focus-visible:outline-focus" /></label>
          <label className="block space-y-1 text-xs font-medium">Email address<input type="email" value={draft.email} onChange={(event) => update("email", event.target.value)} className="h-9 w-full rounded-md border border-border bg-surface px-3 font-normal focus-visible:outline-2 focus-visible:outline-focus" /></label>
        </div>}
        {section === "workspace" && <div className="max-w-lg space-y-3 py-4">
          <label className="block space-y-1 text-xs font-medium">Workspace name<input value={draft.workspace} onChange={(event) => update("workspace", event.target.value)} className="h-9 w-full rounded-md border border-border bg-surface px-3 font-normal focus-visible:outline-2 focus-visible:outline-focus" /></label>
          <label className="block space-y-1 text-xs font-medium">Timezone<select value={draft.timezone} onChange={(event) => update("timezone", event.target.value)} className="h-9 w-full rounded-md border border-border bg-surface px-3 font-normal focus-visible:outline-2 focus-visible:outline-focus"><option value="Asia/Kolkata">India Standard Time (UTC+05:30)</option><option value="Europe/London">London (UTC+00:00)</option><option value="America/New_York">Eastern Time</option></select></label>
        </div>}
        {section === "notifications" && <div className="divide-y divide-border py-2">
          <label className="flex items-center justify-between gap-3 py-3 text-xs"><span><span className="block font-medium">Product updates</span><span className="mt-1 block text-foreground-secondary">Feature announcements and product news.</span></span><input type="checkbox" checked={draft.productUpdates} onChange={(event) => update("productUpdates", event.currentTarget.checked)} className="size-4 accent-primary" /></label>
          <label className="flex items-center justify-between gap-3 py-3 text-xs"><span><span className="block font-medium">Weekly digest</span><span className="mt-1 block text-foreground-secondary">A weekly summary of workspace activity.</span></span><input type="checkbox" checked={draft.weeklyDigest} onChange={(event) => update("weeklyDigest", event.currentTarget.checked)} className="size-4 accent-primary" /></label>
        </div>}
        {section === "security" && <div className="space-y-3 py-4">
          <div className="rounded-md bg-surface-muted p-3"><p className="text-xs font-medium">Password</p><p className="mt-1 text-[11px] text-foreground-secondary">Use a unique password and enable multi-factor authentication where available.</p></div>
          <div className="rounded-md border border-border p-3"><p className="text-xs font-medium">Two-factor authentication</p><p className="mt-1 text-[11px] text-foreground-secondary">Security controls are informational in this frontend demo.</p><Badge>Not connected</Badge></div>
        </div>}
        <footer className="flex flex-wrap items-center justify-between gap-2 border-t border-border pt-3">
          <span className="text-[11px] text-foreground-secondary">{isDirty ? "You have unsaved changes." : "All changes saved."}</span>
          <div className="flex gap-2"><Button size="sm" variant="outline" onClick={cancel} disabled={!isDirty}>Cancel</Button><Button size="sm" onClick={save} disabled={!isDirty || section === "security"}>Save changes</Button></div>
        </footer>
      </section>
    </div>
    {message && <p role="status" className="rounded-md bg-surface-muted p-3 text-xs text-foreground-secondary">{message}</p>}
    <p className="text-[10px] text-foreground-tertiary">Demo only: settings are held in local component state. No account, workspace or security service is connected.</p>
  </div>;
}

function ProfileSummary() {
  const [following, setFollowing] = useState(false);
  return <Card padding="md"><div className="flex items-start gap-4"><div className="flex size-14 items-center justify-center rounded-full bg-primary/10 text-lg font-semibold text-primary">AM</div><div className="min-w-0 flex-1"><h3 className="text-sm font-semibold">Alex Morgan</h3><p className="mt-1 text-xs text-foreground-secondary">Product designer · Design team</p><p className="mt-2 text-[11px] text-foreground-tertiary">San Francisco, CA · Joined March 2024</p></div><Button size="sm" variant={following ? "outline" : "primary"} onClick={() => setFollowing((v) => !v)}>{following ? "Following" : "Follow"}</Button></div><div className="mt-5 grid grid-cols-3 border-t border-border pt-4 text-center"><div><p className="text-lg font-semibold">24</p><p className="text-[10px] text-foreground-secondary">Projects</p></div><div><p className="text-lg font-semibold">1.8k</p><p className="text-[10px] text-foreground-secondary">Followers</p></div><div><p className="text-lg font-semibold">12</p><p className="text-[10px] text-foreground-secondary">Teams</p></div></div></Card>;
}


type MemberRecord = { id: number; name: string; email: string; role: string; status: "Active" | "Invited" | "Suspended" };
function UserManagementPattern() {
  const [members, setMembers] = useState<MemberRecord[]>([
    { id: 1, name: "Aarav Mehta", email: "aarav@example.com", role: "Admin", status: "Active" },
    { id: 2, name: "Maya Sharma", email: "maya@example.com", role: "Editor", status: "Active" },
    { id: 3, name: "Rohan Kapoor", email: "rohan@example.com", role: "Viewer", status: "Invited" },
  ]);
  const [query, setQuery] = useState("");
  const [email, setEmail] = useState("");
  const [role, setRole] = useState("Editor");
  const [message, setMessage] = useState("");
  const visible = members.filter((m) => `${m.name} ${m.email}`.toLowerCase().includes(query.toLowerCase()));
  const invite = () => {
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) { setMessage("Enter a valid email address."); return; }
    if (members.some((m) => m.email.toLowerCase() === email.toLowerCase())) { setMessage("This member already exists."); return; }
    setMembers((items) => [...items, { id: Date.now(), name: email.split("@")[0], email, role, status: "Invited" }]);
    setEmail(""); setMessage("Invitation added to the demo list.");
  };
  return <div className="space-y-3">
    <div className="grid gap-2 sm:grid-cols-[1fr_auto]"><input aria-label="Search members" value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Search members" className="h-9 rounded-md border border-border bg-surface px-3 text-xs" /><span className="self-center text-xs text-foreground-secondary">{members.length} members</span></div>
    <div className="grid gap-2 rounded-lg border border-border p-3 sm:grid-cols-[1fr_130px_auto]"><input aria-label="Invite email" type="email" value={email} onChange={(e) => setEmail(e.target.value)} placeholder="name@company.com" className="h-9 min-w-0 rounded-md border border-border bg-surface px-3 text-xs" /><select aria-label="Invite role" value={role} onChange={(e) => setRole(e.target.value)} className="h-9 rounded-md border border-border bg-surface px-2 text-xs"><option>Admin</option><option>Editor</option><option>Viewer</option></select><Button size="sm" onClick={invite}>Invite member</Button></div>
    <div className="overflow-x-auto rounded-lg border border-border"><table className="w-full min-w-[540px] text-left text-xs"><thead className="bg-surface-muted text-foreground-secondary"><tr><th className="p-3">Member</th><th className="p-3">Role</th><th className="p-3">Status</th><th className="p-3">Action</th></tr></thead><tbody>{visible.map((m) => <tr key={m.id} className="border-t border-border"><td className="p-3"><span className="block font-medium">{m.name}</span><span className="text-foreground-secondary">{m.email}</span></td><td className="p-3"><select aria-label={`${m.name} role`} value={m.role} onChange={(e) => setMembers((items) => items.map((item) => item.id === m.id ? { ...item, role: e.target.value } : item))} className="rounded border border-border bg-surface p-1"><option>Admin</option><option>Editor</option><option>Viewer</option></select></td><td className="p-3">{m.status}</td><td className="p-3"><button type="button" className="text-foreground-secondary underline" onClick={() => setMembers((items) => items.map((item) => item.id === m.id ? { ...item, status: item.status === "Suspended" ? "Active" : "Suspended" } : item))}>{m.status === "Suspended" ? "Reactivate" : "Suspend"}</button></td></tr>)}</tbody></table></div>
    {message && <p role="status" className="text-xs text-foreground-secondary">{message}</p>}
    <p className="text-[10px] text-foreground-tertiary">Demo only. Invitations and member access are not sent to a backend.</p>
  </div>;
}

function AuditLogPattern() {
  const entries = [
    { actor: "Maya Sharma", action: "Updated workspace settings", target: "Workspace", time: "Today, 10:42", type: "Settings" },
    { actor: "Aarav Mehta", action: "Invited a team member", target: "rohan@example.com", time: "Today, 09:18", type: "Members" },
    { actor: "Alex Morgan", action: "Exported customer records", target: "Customers · CSV", time: "Yesterday, 16:30", type: "Data" },
    { actor: "Maya Sharma", action: "Changed a role permission", target: "Editor", time: "Yesterday, 14:05", type: "Access" },
  ];
  const [filter, setFilter] = useState("All events");
  const [query, setQuery] = useState("");
  const filtered = entries.filter((e) => (filter === "All events" || e.type === filter) && `${e.actor} ${e.action} ${e.target}`.toLowerCase().includes(query.toLowerCase()));
  return <div className="space-y-3">
    <div className="flex flex-wrap gap-2"><input aria-label="Search audit events" value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Search activity" className="h-9 min-w-0 flex-1 rounded-md border border-border bg-surface px-3 text-xs" /><select aria-label="Audit event type" value={filter} onChange={(e) => setFilter(e.target.value)} className="h-9 rounded-md border border-border bg-surface px-2 text-xs">{["All events", "Settings", "Members", "Data", "Access"].map((v) => <option key={v}>{v}</option>)}</select></div>
    <div className="divide-y divide-border rounded-lg border border-border">{filtered.map((e, i) => <div key={i} className="flex flex-wrap items-start justify-between gap-2 p-3 text-xs"><div><p className="font-medium">{e.action}</p><p className="mt-1 text-foreground-secondary">{e.actor} · {e.target}</p></div><div className="text-right"><span className="rounded bg-surface-muted px-2 py-1">{e.type}</span><p className="mt-2 text-foreground-tertiary">{e.time}</p></div></div>)}{filtered.length === 0 && <p className="p-5 text-center text-xs text-foreground-secondary">No matching events.</p>}</div>
    <p className="text-[10px] text-foreground-tertiary">Sample audit data for layout demonstration; not a tamper-proof activity record.</p>
  </div>;
}

function ApiKeyManagementPattern() {
  const [keys, setKeys] = useState([{ id: 1, name: "Production API", value: "sk_live_demo_••••••••••••8f2a", created: "12 Dec 2026", visible: false, active: true }, { id: 2, name: "Staging integration", value: "sk_test_demo_••••••••••••3c91", created: "08 Dec 2026", visible: false, active: true }]);
  const [name, setName] = useState("");
  const [notice, setNotice] = useState("");
  const create = () => { if (!name.trim()) { setNotice("Enter a key name."); return; } setKeys((items) => [...items, { id: Date.now(), name: name.trim(), value: "sk_demo_••••••••••••" + Math.random().toString(16).slice(2, 6), created: "Just now", visible: false, active: true }]); setName(""); setNotice("Demo key created. Copy it now in a real application."); };
  return <div className="space-y-3">
    <div className="flex flex-col gap-2 sm:flex-row"><input aria-label="API key name" value={name} onChange={(e) => setName(e.target.value)} placeholder="e.g. Reporting integration" className="h-9 min-w-0 flex-1 rounded-md border border-border bg-surface px-3 text-xs" /><Button size="sm" onClick={create}>Create API key</Button></div>
    <div className="divide-y divide-border rounded-lg border border-border">{keys.map((key) => <div key={key.id} className="space-y-2 p-3"><div className="flex flex-wrap items-center justify-between gap-2"><span className="text-xs font-medium">{key.name}</span><span className="text-[11px] text-foreground-secondary">{key.active ? "Active" : "Revoked"}</span></div><code className="block break-all rounded bg-surface-muted p-2 text-[11px]">{key.value}</code><div className="flex gap-3 text-[11px]"><span className="text-foreground-tertiary">Created {key.created}</span><button type="button" disabled={!key.active} className="underline disabled:opacity-40" onClick={() => setKeys((items) => items.map((item) => item.id === key.id ? { ...item, active: false } : item))}>Revoke key</button></div></div>)}</div>
    {notice && <p role="status" className="text-xs text-foreground-secondary">{notice}</p>}
    <p className="text-[10px] text-foreground-tertiary">Illustrative keys only. No real credentials are generated or connected.</p>
  </div>;
}

function BillingInvoicesPattern() {
  const invoices = [{ id: "INV-2026-014", date: "01 Dec 2026", amount: "₹2,499.00", status: "Paid" }, { id: "INV-2026-013", date: "01 Nov 2026", amount: "₹2,499.00", status: "Paid" }, { id: "INV-2026-012", date: "01 Oct 2026", amount: "₹2,499.00", status: "Paid" }];
  const [method, setMethod] = useState("Visa ending 4242");
  const [notice, setNotice] = useState("");
  return <div className="space-y-4">
    <div className="grid gap-3 sm:grid-cols-2"><div className="rounded-lg border border-border p-3"><p className="text-xs text-foreground-secondary">Current plan</p><p className="mt-1 text-lg font-semibold">Business</p><p className="text-xs text-foreground-secondary">₹2,499 / month</p></div><div className="rounded-lg border border-border p-3"><p className="text-xs text-foreground-secondary">Next billing date</p><p className="mt-1 text-lg font-semibold">01 Jan 2027</p><p className="text-xs text-foreground-secondary">Auto-renewal enabled</p></div></div>
    <label className="block space-y-1 text-xs font-medium">Payment method<select aria-label="Payment method" value={method} onChange={(e) => setMethod(e.target.value)} className="h-9 w-full rounded-md border border-border bg-surface px-3 font-normal"><option>Visa ending 4242</option><option>UPI · alex@okaxis</option><option>Net banking</option></select></label>
    <div className="overflow-x-auto rounded-lg border border-border"><table className="w-full min-w-[440px] text-left text-xs"><thead className="bg-surface-muted"><tr><th className="p-3">Invoice</th><th className="p-3">Date</th><th className="p-3">Amount</th><th className="p-3">Status</th></tr></thead><tbody>{invoices.map((i) => <tr key={i.id} className="border-t border-border"><td className="p-3 font-medium">{i.id}</td><td className="p-3">{i.date}</td><td className="p-3">{i.amount}</td><td className="p-3">{i.status}</td></tr>)}</tbody></table></div>
    <Button size="sm" variant="outline" onClick={() => setNotice("Payment method preference updated in this demo.")}>Save payment preference</Button>
    {notice && <p role="status" className="text-xs text-foreground-secondary">{notice}</p>}
    <p className="text-[10px] text-foreground-tertiary">Sample billing records only. No payment method or subscription is changed.</p>
  </div>;
}

function UsageLimitsPattern() {
  const [period, setPeriod] = useState("This month");
  const metrics = [{ label: "Team members", used: 8, limit: 10, unit: "members" }, { label: "Projects", used: 24, limit: 50, unit: "projects" }, { label: "Storage", used: 7.2, limit: 10, unit: "GB" }, { label: "API requests", used: 82000, limit: 100000, unit: "requests" }];
  return <div className="space-y-3">
    <div className="flex flex-wrap items-center justify-between gap-2"><div><p className="text-xs font-medium">Business plan usage</p><p className="text-[11px] text-foreground-secondary">Usage resets on 01 Jan 2027</p></div><select aria-label="Usage period" value={period} onChange={(e) => setPeriod(e.target.value)} className="h-8 rounded-md border border-border bg-surface px-2 text-xs"><option>This month</option><option>Last month</option></select></div>
    <div className="grid gap-3 sm:grid-cols-2">{metrics.map((m) => <div key={m.label} className="rounded-lg border border-border p-3"><div className="flex justify-between gap-2 text-xs"><span className="font-medium">{m.label}</span><span className="text-foreground-secondary">{m.used.toLocaleString()} / {m.limit.toLocaleString()} {m.unit}</span></div><div className="mt-3 h-2 overflow-hidden rounded-full bg-surface-muted"><div className="h-full rounded-full bg-foreground" style={{ width: `${Math.min(100, m.used / m.limit * 100)}%` }} /></div><p className="mt-2 text-[10px] text-foreground-tertiary">{Math.round(m.used / m.limit * 100)}% used</p></div>)}</div>
    <p role="status" className="text-[11px] text-foreground-secondary">Showing sample usage for: {period.toLowerCase()}.</p>
    <p className="text-[10px] text-foreground-tertiary">Illustrative usage data; no metering service is connected.</p>
  </div>;
}


function WorkspaceSwitcherPattern() {
  const [active, setActive] = useState("Northstar Studio");
  const [workspaces, setWorkspaces] = useState(["Northstar Studio", "Brightside Labs", "Fieldwork Co."]);
  const [name, setName] = useState("");
  const [notice, setNotice] = useState("");
  const add = () => { const value = name.trim(); if (!value) { setNotice("Enter a workspace name."); return; } if (workspaces.some((w) => w.toLowerCase() === value.toLowerCase())) { setNotice("That workspace already exists."); return; } setWorkspaces((items) => [...items, value]); setActive(value); setName(""); setNotice("Workspace created and selected in this demo."); };
  return <div className="max-w-lg space-y-3">
    <div className="rounded-lg border border-border p-3"><p className="text-[11px] text-foreground-secondary">Current workspace</p><p className="mt-1 text-sm font-semibold">{active}</p><p className="mt-1 text-[11px] text-foreground-secondary">Switch context without leaving the application.</p></div>
    <label className="block space-y-1 text-xs font-medium">Switch workspace<select aria-label="Switch workspace" value={active} onChange={(e) => { setActive(e.target.value); setNotice("Workspace context switched."); }} className="h-9 w-full rounded-md border border-border bg-surface px-3 font-normal">{workspaces.map((w) => <option key={w}>{w}</option>)}</select></label>
    <div className="flex flex-col gap-2 sm:flex-row"><input aria-label="New workspace name" value={name} onChange={(e) => setName(e.target.value)} placeholder="New workspace name" className="h-9 min-w-0 flex-1 rounded-md border border-border bg-surface px-3 text-xs" /><Button size="sm" onClick={add}>Create workspace</Button></div>
    {notice && <p role="status" className="text-xs text-foreground-secondary">{notice}</p>}
    <p className="text-[10px] text-foreground-tertiary">Demo context only; no organisation, membership or billing records are created.</p>
  </div>;
}

function SessionManagementPattern() {
  const [sessions, setSessions] = useState([
    { id: 1, device: "MacBook Pro · Chrome", location: "Jaipur, India", last: "Active now", current: true, active: true },
    { id: 2, device: "iPhone · Safari", location: "Jaipur, India", last: "2 hours ago", current: false, active: true },
    { id: 3, device: "Windows · Edge", location: "Delhi, India", last: "Yesterday", current: false, active: true },
  ]);
  const revoke = (id: number) => setSessions((items) => items.map((s) => s.id === id ? { ...s, active: false } : s));
  return <div className="space-y-3">
    <div className="flex items-center justify-between gap-2"><p className="text-xs font-medium">Signed-in devices</p><Badge>{sessions.filter((s) => s.active).length} active</Badge></div>
    <div className="divide-y divide-border rounded-lg border border-border">{sessions.map((s) => <div key={s.id} className="flex flex-wrap items-center justify-between gap-3 p-3"><div className="min-w-0"><p className="text-xs font-medium">{s.device} {s.current && <Badge>Current</Badge>}</p><p className="mt-1 text-[11px] text-foreground-secondary">{s.location} · {s.last}</p></div>{s.current ? <span className="text-[11px] text-foreground-secondary">This device</span> : s.active ? <button type="button" onClick={() => revoke(s.id)} className="text-xs underline">Revoke session</button> : <Badge>Revoked</Badge>}</div>)}</div>
    <p role="status" className="text-[11px] text-foreground-secondary">Revoking a session updates this local demo only.</p>
  </div>;
}

function IntegrationConnectionsPattern() {
  const [items, setItems] = useState([{ id: "slack", name: "Slack", detail: "Team notifications", connected: true }, { id: "github", name: "GitHub", detail: "Repository activity", connected: false }, { id: "google", name: "Google Drive", detail: "File storage", connected: false }, { id: "stripe", name: "Stripe", detail: "Billing events", connected: true }]);
  const [filter, setFilter] = useState("All");
  const filtered = items.filter((item) => filter === "All" || (filter === "Connected" ? item.connected : !item.connected));
  return <div className="space-y-3">
    <div className="flex items-center justify-between gap-2"><p className="text-xs font-medium">Available integrations</p><select aria-label="Integration filter" value={filter} onChange={(e) => setFilter(e.target.value)} className="h-8 rounded-md border border-border bg-surface px-2 text-xs"><option>All</option><option>Connected</option><option>Not connected</option></select></div>
    <div className="grid gap-2 sm:grid-cols-2">{filtered.map((item) => <div key={item.id} className="flex items-center justify-between gap-2 rounded-lg border border-border p-3"><div><p className="text-xs font-medium">{item.name}</p><p className="mt-1 text-[11px] text-foreground-secondary">{item.detail}</p><p className="mt-1 text-[10px] text-foreground-tertiary">{item.connected ? "Connected" : "Not connected"}</p></div><Button size="sm" variant="outline" onClick={() => setItems((all) => all.map((entry) => entry.id === item.id ? { ...entry, connected: !entry.connected } : entry))}>{item.connected ? "Disconnect" : "Connect"}</Button></div>)}</div>
    <p className="text-[10px] text-foreground-tertiary">Connection states are simulated; OAuth and third-party permissions are not invoked.</p>
  </div>;
}

function WebhookDeliveryPattern() {
  const [events, setEvents] = useState([{ id: "evt_2048", event: "invoice.paid", endpoint: "https://api.example.com/hooks/billing", status: "Failed", attempts: 3 }, { id: "evt_2047", event: "user.created", endpoint: "https://api.example.com/hooks/users", status: "Delivered", attempts: 1 }, { id: "evt_2046", event: "order.updated", endpoint: "https://api.example.com/hooks/orders", status: "Pending", attempts: 0 }]);
  const [filter, setFilter] = useState("All");
  const visible = events.filter((e) => filter === "All" || e.status === filter);
  return <div className="space-y-3">
    <div className="flex items-center justify-between gap-2"><p className="text-xs font-medium">Recent deliveries</p><select aria-label="Delivery status filter" value={filter} onChange={(e) => setFilter(e.target.value)} className="h-8 rounded-md border border-border bg-surface px-2 text-xs"><option>All</option><option>Failed</option><option>Delivered</option><option>Pending</option></select></div>
    <div className="divide-y divide-border rounded-lg border border-border">{visible.map((e) => <div key={e.id} data-testid={`webhook-event-${e.id}`} className="flex flex-wrap items-center justify-between gap-2 p-3"><div className="min-w-0"><p className="text-xs font-medium">{e.event}</p><p className="mt-1 break-all text-[10px] text-foreground-secondary">{e.endpoint}</p><p className="mt-1 text-[10px] text-foreground-tertiary">{e.id} · {e.attempts} attempts</p></div><div className="flex items-center gap-2"><Badge>{e.status}</Badge>{e.status === "Failed" && <button type="button" className="text-xs underline" onClick={() => { setFilter("All"); setEvents((all) => all.map((item) => item.id === e.id ? { ...item, status: "Pending", attempts: item.attempts + 1 } : item)); }}>Retry</button>}</div></div>)}</div>
    <p className="text-[10px] text-foreground-tertiary">Sample delivery records; retries do not send real HTTP requests.</p>
  </div>;
}

function PrivacyRequestsPattern() {
  const [kind, setKind] = useState("Access my data");
  const [requests, setRequests] = useState([{ id: "PR-1042", kind: "Correct my data", status: "In review" }]);
  const [notice, setNotice] = useState("");
  const submit = () => { const id = "PR-" + (1043 + requests.length - 1); setRequests((items) => [...items, { id, kind, status: "Received" }]); setNotice("Privacy request submitted in this demo."); };
  return <div className="space-y-3">
    <div className="rounded-lg border border-border p-3"><p className="text-xs font-medium">Your data rights</p><p className="mt-1 text-[11px] text-foreground-secondary">Submit a request to access, correct or delete personal data, or ask about processing.</p><label className="mt-3 block space-y-1 text-xs font-medium">Request type<select aria-label="Privacy request type" value={kind} onChange={(e) => setKind(e.target.value)} className="h-9 w-full rounded-md border border-border bg-surface px-3 font-normal"><option>Access my data</option><option>Correct my data</option><option>Delete my data</option><option>Ask about data processing</option></select></label><Button className="mt-3" size="sm" onClick={submit}>Submit request</Button></div>
    <div className="space-y-2"><p className="text-xs font-medium">Request history</p>{requests.map((r) => <div key={r.id} data-testid={`privacy-request-${r.id}`} className="flex flex-wrap items-center justify-between gap-2 rounded-md border border-border p-3 text-xs"><span>{r.kind} <span className="ml-2 text-foreground-tertiary">{r.id}</span></span><Badge>{r.status}</Badge></div>)}</div>
    {notice && <p role="status" className="text-xs text-foreground-secondary">{notice}</p>}
    <p className="text-[10px] text-foreground-tertiary">Request tracking prototype only; no identity verification or legal request processing is connected.</p>
  </div>;
}


function KanbanBoardPattern() {
  const [tasks, setTasks] = useState([
    { id: 1, title: "Audit current experience", status: "todo", owner: "Aarav" },
    { id: 2, title: "Prepare content outline", status: "todo", owner: "Maya" },
    { id: 3, title: "Build responsive header", status: "progress", owner: "Rohan" },
    { id: 4, title: "Review dashboard UI", status: "progress", owner: "Ishita" },
    { id: 5, title: "Project kickoff", status: "done", owner: "Aarav" },
  ]);
  const [newTask, setNewTask] = useState("");
  const columns = [{ id: "todo", title: "To do" }, { id: "progress", title: "In progress" }, { id: "done", title: "Done" }];
  const addTask = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const title = newTask.trim();
    if (!title) return;
    setTasks((items) => [...items, { id: Math.max(0, ...items.map((item) => item.id)) + 1, title, status: "todo", owner: "You" }]);
    setNewTask("");
  };
  return <div className="space-y-4">
    <form onSubmit={addTask} className="flex flex-col gap-2 sm:flex-row">
      <div className="min-w-0 flex-1"><Input label="New task" placeholder="Add a task to the board…" value={newTask} onChange={(event) => setNewTask(event.target.value)} /></div>
      <Button type="submit" size="md" disabled={!newTask.trim()} className="self-end">Add task</Button>
    </form>
    <div className="grid gap-3 md:grid-cols-3">
      {columns.map((column) => {
        const columnTasks = tasks.filter((task) => task.status === column.id);
        return <section key={column.id} aria-label={column.title} className="min-w-0 rounded-lg bg-surface-muted p-3">
          <div className="mb-3 flex items-center justify-between"><h3 className="text-xs font-semibold">{column.title}</h3><Badge>{columnTasks.length}</Badge></div>
          <ul className="space-y-2">
            {columnTasks.map((task) => <li key={task.id} className="rounded-md border border-border bg-surface p-3">
              <p className="text-xs font-medium">{task.title}</p>
              <div className="mt-2 flex items-center justify-between gap-2"><span className="text-[10px] text-foreground-secondary">{task.owner}</span>
                <label className="sr-only" htmlFor={`kanban-status-${task.id}`}>Move {task.title}</label>
                <select id={`kanban-status-${task.id}`} aria-label={`Move ${task.title}`} value={task.status} onChange={(event) => setTasks((items) => items.map((item) => item.id === task.id ? { ...item, status: event.target.value } : item))} className="max-w-[125px] rounded-md border border-border bg-surface px-2 py-1 text-[10px] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-focus">
                  {columns.map((option) => <option key={option.id} value={option.id}>{option.title}</option>)}
                </select>
              </div>
            </li>)}
            {!columnTasks.length && <li className="rounded-md border border-dashed border-border px-3 py-5 text-center text-[11px] text-foreground-tertiary">No tasks in this stage.</li>}
          </ul>
        </section>;
      })}
    </div>
    <p role="status" className="text-[11px] text-foreground-secondary">{tasks.length} tasks across {columns.length} workflow stages.</p>
  </div>;
}

function ProductCataloguePattern() {
  const products = [
    { id: "P-101", name: "Everyday backpack", category: "Bags", price: 2499, detail: "Durable canvas · 20L" },
    { id: "P-102", name: "Ceramic bottle", category: "Home", price: 899, detail: "Double-wall · 500 ml" },
    { id: "P-103", name: "Travel pouch", category: "Bags", price: 699, detail: "Water-resistant · Compact" },
    { id: "P-104", name: "Desk organiser", category: "Workspace", price: 1299, detail: "Recycled wood · Modular" },
    { id: "P-105", name: "Task light", category: "Workspace", price: 1899, detail: "Adjustable · Warm LED" },
    { id: "P-106", name: "Serving bowl", category: "Home", price: 1199, detail: "Stoneware · Handmade" },
  ];
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState("all");
  const [cartCount, setCartCount] = useState(0);
  const [notice, setNotice] = useState("");
  const visible = products.filter((product) => (category === "all" || product.category === category) && (product.name + " " + product.detail).toLowerCase().includes(query.toLowerCase()));
  return <div className="space-y-4">
    <div className="flex flex-col gap-2 sm:flex-row">
      <div className="min-w-0 flex-1"><Input label="Search products" placeholder="Search by product name or detail…" value={query} onChange={(event) => setQuery(event.target.value)} /></div>
      <div className="sm:w-44"><Select label="Category" value={category} onChange={(event) => setCategory(event.target.value)} options={[{ label: "All categories", value: "all" }, { label: "Bags", value: "Bags" }, { label: "Home", value: "Home" }, { label: "Workspace", value: "Workspace" }]} /></div>
    </div>
    <div className="flex items-center justify-between gap-3"><p className="text-[11px] text-foreground-secondary">{visible.length} of {products.length} products</p><Badge tone="info">Cart · {cartCount}</Badge></div>
    <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
      {visible.map((product) => <Card key={product.id} padding="sm">
        <div className="flex aspect-[4/3] items-center justify-center rounded-md bg-surface-muted"><span aria-hidden="true" className="material-symbols-rounded text-4xl text-foreground-tertiary">{["backpack", "water_bottle", "luggage", "desk", "light", "bowl"][products.indexOf(product)]}</span></div>
        <div className="mt-3 flex items-start justify-between gap-2"><div className="min-w-0"><h3 className="text-xs font-semibold">{product.name}</h3><p className="mt-1 text-[11px] text-foreground-secondary">{product.detail}</p></div><Badge>{product.category}</Badge></div>
        <div className="mt-3 flex items-center justify-between gap-2"><span className="text-sm font-semibold tabular-nums">₹{product.price.toLocaleString("en-IN")}</span><Button size="sm" variant="outline" onClick={() => { setCartCount((count) => count + 1); setNotice(`${product.name} added to cart.`); }}>Add to cart</Button></div>
      </Card>)}
      {!visible.length && <div className="sm:col-span-2 lg:col-span-3"><div className="rounded-lg border border-dashed border-border p-8 text-center"><h3 className="text-sm font-semibold">No products found</h3><p className="mt-1 text-xs text-foreground-secondary">Try another search or choose a different category.</p><Button className="mt-3" size="sm" variant="outline" onClick={() => { setQuery(""); setCategory("all"); }}>Clear filters</Button></div></div>}
    </div>
    {notice && <p role="status" className="text-[11px] text-foreground-secondary">{notice}</p>}
  </div>;
}

function HelpCenterPattern() {
  const topics = [{ id: "getting-started", title: "Getting started", icon: "rocket_launch" }, { id: "account-billing", title: "Account & billing", icon: "credit_card" }, { id: "troubleshooting", title: "Troubleshooting", icon: "build" }];
  const articles = [
    { title: "How do I reset my password?", topic: "account-billing", body: "Use the password reset link on the sign-in page. We will send a secure link to your registered email address." },
    { title: "Where can I find invoices?", topic: "account-billing", body: "Open workspace settings and choose Billing and invoices to review your payment history." },
    { title: "How do I invite a teammate?", topic: "getting-started", body: "Open Team settings, choose Invite member and enter the teammate's work email address." },
    { title: "How do I create my first project?", topic: "getting-started", body: "Choose New project from your workspace and follow the setup steps." },
    { title: "Why is my file upload failing?", topic: "troubleshooting", body: "Check the supported file type and size, then retry. If the issue continues, contact support with the error details." },
  ];
  const [query, setQuery] = useState("");
  const [topic, setTopic] = useState("all");
  const visible = articles.filter((article) => (topic === "all" || article.topic === topic) && (article.title + " " + article.body).toLowerCase().includes(query.toLowerCase()));
  return <div className="space-y-4">
    <div className="mx-auto max-w-xl text-center"><span aria-hidden="true" className="material-symbols-rounded text-3xl text-primary">support_agent</span><h3 className="mt-2 text-lg font-semibold">How can we help?</h3><p className="mt-1 text-xs text-foreground-secondary">Search answers or browse a topic to find the right guidance.</p></div>
    <Input label="Search help articles" placeholder="Describe what you need help with…" value={query} onChange={(event) => setQuery(event.target.value)} />
    <div className="grid gap-2 sm:grid-cols-3">
      {topics.map((item) => <button type="button" key={item.id} aria-pressed={topic === item.id} onClick={() => setTopic((current) => current === item.id ? "all" : item.id)} className={`rounded-lg border p-3 text-left transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-focus ${topic === item.id ? "border-focus bg-primary/5" : "border-border bg-surface hover:bg-surface-muted"}`}>
        <span aria-hidden="true" className="material-symbols-rounded text-lg text-primary">{item.icon}</span><span className="mt-2 block text-xs font-semibold">{item.title}</span><span className="mt-1 block text-[10px] text-foreground-secondary">{articles.filter((article) => article.topic === item.id).length} articles</span>
      </button>)}
    </div>
    <div className="flex items-center justify-between gap-2"><h4 className="text-xs font-semibold">Helpful articles</h4><Button size="sm" variant="ghost" onClick={() => { setTopic("all"); setQuery(""); }}>Clear filters</Button></div>
    <div className="divide-y divide-border rounded-lg border border-border">
      {visible.map((article) => <details key={article.title} className="group p-3"><summary className="cursor-pointer list-none text-xs font-medium focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-focus">{article.title}<span aria-hidden="true" className="material-symbols-rounded float-right text-base text-foreground-tertiary group-open:rotate-180">expand_more</span></summary><p className="mt-2 text-xs leading-5 text-foreground-secondary">{article.body}</p></details>)}
      {!visible.length && <p className="p-5 text-center text-xs text-foreground-secondary">No articles match your search.</p>}
    </div>
    <p className="text-[11px] text-foreground-secondary">Can't find an answer? Contact the support team.</p>
  </div>;
}

export function AdditionalPatterns() {
  return <div className="space-y-5">\n    <PatternFrame id="workspace-switcher" title="Workspace switcher" description="Switch the active organisation context and add a workspace in a compact product-level control."><WorkspaceSwitcherPattern /></PatternFrame>
    <PatternFrame id="session-management" title="Session management" description="Review signed-in devices and revoke sessions that should no longer have access."><SessionManagementPattern /></PatternFrame>
    <PatternFrame id="integration-connections" title="Integration connections" description="Browse connected services and manage integration connection states."><IntegrationConnectionsPattern /></PatternFrame>
    <PatternFrame id="webhook-delivery" title="Webhook delivery log" description="Inspect event delivery outcomes, filter failures and retry failed deliveries."><WebhookDeliveryPattern /></PatternFrame>
    <PatternFrame id="privacy-requests" title="Privacy requests" description="Submit and track data access, correction, deletion and processing requests."><PrivacyRequestsPattern /></PatternFrame>

    <PatternFrame id="user-management" title="User management" description="Invite members, assign roles, search the team and suspend or reactivate access."><UserManagementPattern /></PatternFrame>
    <PatternFrame id="audit-log" title="Audit log" description="Search and filter a chronological record of workspace and access events."><AuditLogPattern /></PatternFrame>
    <PatternFrame id="api-key-management" title="API key management" description="Create named integration keys and revoke access with clear security boundaries."><ApiKeyManagementPattern /></PatternFrame>
    <PatternFrame id="billing-invoices" title="Billing & invoices" description="Review plan billing, payment preferences and invoice history."><BillingInvoicesPattern /></PatternFrame>
    <PatternFrame id="usage-limits" title="Usage & limits" description="Monitor resource consumption against plan limits and reset periods."><UsageLimitsPattern /></PatternFrame>

    <PatternFrame id="bulk-actions" title="Bulk actions" description="Select multiple records, apply safe status changes, and confirm destructive actions before removing records."><BulkActionsPattern /></PatternFrame>
    <PatternFrame id="import-export" title="Import / export" description="Upload CSV data, map columns, validate row-level errors, confirm valid imports and export the current records."><ImportExportPattern /></PatternFrame>
    <PatternFrame id="settings-layout" title="Settings layout" description="A responsive settings shell with section navigation, editable preferences, save and cancel states, and unsaved-change protection."><SettingsLayoutPattern /></PatternFrame>
    <PatternFrame id="role-permissions" title="Role & permission management" description="Create roles, configure granular workspace access, protect default roles and review permission changes."><RolePermissionsPattern /></PatternFrame>
     <PatternFrame id="list-detail" title="List–detail" description="A responsive master–detail workspace with searchable records, filters, keyboard-accessible selection, detail context and loading or empty states."><ListDetailPattern /></PatternFrame>
    <PatternFrame id="checkout-flow" title="Multi-step checkout" description="A validated three-step checkout with progress, preserved form data, editable review and confirmation feedback."><CheckoutFlow /></PatternFrame>
    <PatternFrame id="onboarding-checklist" title="Product onboarding checklist" description="Help new users reach their first meaningful outcome with guided setup tasks."><OnboardingFlow /></PatternFrame>
    <PatternFrame id="pricing-comparison" title="Pricing comparison" description="Compare tiers, billing periods and included capabilities."><PricingComparison /></PatternFrame>
    <PatternFrame id="support-inbox" title="Support inbox" description="A filtered ticket queue with status and requester context."><SupportInbox /></PatternFrame>
    <PatternFrame id="approval-workflow" title="Approval workflow" description="Review a request and move it through an explicit approval state."><ApprovalWorkflow /></PatternFrame>
    <PatternFrame id="file-upload" title="File upload" description="Select multiple files, review the upload queue and remove items."><FileUploadFlow /></PatternFrame>
    <PatternFrame id="activity-feed" title="Activity feed" description="A chronological stream of meaningful events and system updates."><ActivityFeed /></PatternFrame>
    <PatternFrame id="profile-summary" title="Profile summary" description="A reusable profile header with identity, metadata and follow action."><ProfileSummary /></PatternFrame>
    <PatternFrame id="kanban-board" title="Kanban board" description="Organise work into workflow stages and move tasks as their status changes."><KanbanBoardPattern /></PatternFrame>
    <PatternFrame id="product-catalogue" title="Product catalogue" description="Help customers discover products through search, category filters and clear product actions."><ProductCataloguePattern /></PatternFrame>
    <PatternFrame id="help-center" title="Help center discovery" description="A self-service support experience combining topic navigation, article search and expandable answers."><HelpCenterPattern /></PatternFrame>
  </div>;
}
