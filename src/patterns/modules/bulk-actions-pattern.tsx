import { useState } from "react";
import { Badge, Button, Select, AlertDialog } from "../../components/ui";
import { type BulkRecord, initialBulkRecords } from "../support";

export function BulkActionsPattern() {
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
