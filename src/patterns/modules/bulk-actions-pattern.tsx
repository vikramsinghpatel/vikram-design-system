import { useState } from "react";
import { Badge, Button, AlertDialog } from "../../components/ui";
import { BulkSelectionList } from "../../../packages/react/src/patterns";
import { initialBulkRecords } from "../support";

type BulkRecord = (typeof initialBulkRecords)[number];

export function BulkActionsPattern() {
  const [records, setRecords] = useState<BulkRecord[]>(initialBulkRecords);
  const [pendingDelete, setPendingDelete] = useState<readonly BulkRecord[]>([]);
  const [confirmDelete, setConfirmDelete] = useState(false);
  const [message, setMessage] = useState("");

  const updateStatus = (selected: readonly BulkRecord[], status: "Active" | "Inactive") => {
    const selectedIds = new Set(selected.map((record) => record.id));
    setRecords((current) => current.map((record) =>
      selectedIds.has(record.id) ? { ...record, status } : record,
    ));
    setMessage(`${selected.length} ${selected.length === 1 ? "user" : "users"} ${status.toLowerCase()}.`);
  };

  const deleteSelected = () => {
    const ids = new Set(pendingDelete.map((record) => record.id));
    setRecords((current) => current.filter((record) => !ids.has(record.id)));
    setMessage(`${pendingDelete.length} ${pendingDelete.length === 1 ? "user" : "users"} deleted from this demo.`);
    setPendingDelete([]);
    setConfirmDelete(false);
  };

  const reset = () => {
    setRecords(initialBulkRecords);
    setPendingDelete([]);
    setConfirmDelete(false);
    setMessage("Demo records restored.");
  };

  return (
    <div className="space-y-3">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <p className="text-xs text-foreground-secondary">{records.length} users</p>
        <Button size="sm" variant="outline" onClick={reset}>Reset demo</Button>
      </div>
      <BulkSelectionList
        items={records}
        getKey={(record) => record.id}
        label="User bulk actions"
        actions={[
          { id: "activate", label: "Activate", onAction: (selected) => updateStatus(selected, "Active") },
          { id: "deactivate", label: "Deactivate", onAction: (selected) => updateStatus(selected, "Inactive") },
          {
            id: "delete",
            label: "Delete",
            destructive: true,
            onAction: (selected) => {
              setPendingDelete(selected);
              setConfirmDelete(true);
            },
          },
        ]}
        renderItem={(record) => (
          <div className="flex flex-wrap items-center gap-3 py-1">
            <div className="min-w-0 flex-1">
              <p className="truncate text-xs font-medium">{record.name}</p>
              <p className="mt-0.5 truncate text-[11px] text-foreground-secondary">{record.email} · {record.id}</p>
            </div>
            <span className="hidden text-xs text-foreground-secondary sm:block">{record.role}</span>
            <Badge tone={record.status === "Active" ? "success" : "neutral"}>{record.status}</Badge>
          </div>
        )}
        emptyState="No users remain. Reset the demo to restore the sample records."
      />
      {message && <p role="status" className="rounded-md bg-surface-muted p-3 text-xs text-foreground-secondary">{message}</p>}
      <p className="text-[10px] text-foreground-tertiary">Selection and bulk updates are local demo interactions; no real user accounts are changed.</p>
      <AlertDialog
        open={confirmDelete}
        onClose={() => { setConfirmDelete(false); setPendingDelete([]); }}
        onConfirm={deleteSelected}
        title={`Delete ${pendingDelete.length} ${pendingDelete.length === 1 ? "user" : "users"}?`}
        description="This removes the selected sample records from this demo. This action cannot be undone until you reset the demo."
        confirmLabel="Delete users"
        tone="destructive"
      />
    </div>
  );
}
