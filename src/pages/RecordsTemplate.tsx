import { useMemo, useState, type FormEvent } from "react";
import { ClipboardList, LayoutDashboard, Settings, Users } from "lucide-react";
import { ApplicationShell } from "../components/ui/layout/ApplicationShell";
import { PageLayout } from "../components/ui/layout/PageLayout";
import { Button } from "../components/ui/actions/Button";
import { Input, Select } from "../components/ui/forms/FormControls";
import { Dialog } from "../components/ui/overlays/Dialog";

type RecordItem = {
  id: string;
  name: string;
  owner: string;
  status: "Active" | "Draft" | "Archived";
  updated: string;
};

const initialRecords: RecordItem[] = [
  { id: "REC-1048", name: "Northstar Workspace", owner: "Ava Patel", status: "Active", updated: "Today" },
  { id: "REC-1047", name: "Customer onboarding", owner: "Liam Chen", status: "Active", updated: "Yesterday" },
  { id: "REC-1046", name: "Partner directory", owner: "Mia Johnson", status: "Draft", updated: "Yesterday" },
  { id: "REC-1045", name: "Quarterly review", owner: "Noah Williams", status: "Archived", updated: "18 Dec 2026" },
];

/** Frontend-only CRUD page template. Replace sample records and local mutations with consumer-owned APIs. */
export function RecordsTemplate() {
  const [records, setRecords] = useState(initialRecords);
  const [query, setQuery] = useState("");
  const [statusFilter, setStatusFilter] = useState("all");
  const [selectedId, setSelectedId] = useState<string | null>(initialRecords[0].id);
  const [dialogOpen, setDialogOpen] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [draftName, setDraftName] = useState("");
  const [draftOwner, setDraftOwner] = useState("");
  const [draftStatus, setDraftStatus] = useState("Active");
  const [notice, setNotice] = useState("");

  const visibleRecords = useMemo(() => {
    const term = query.trim().toLowerCase();
    return records.filter((record) => {
      const matchesQuery = !term || `${record.name} ${record.owner} ${record.id}`.toLowerCase().includes(term);
      const matchesStatus = statusFilter === "all" || record.status.toLowerCase() === statusFilter;
      return matchesQuery && matchesStatus;
    });
  }, [query, records, statusFilter]);
  const selectedRecord = records.find((record) => record.id === selectedId) ?? null;

  const openCreate = () => {
    setEditingId(null);
    setDraftName("");
    setDraftOwner("");
    setDraftStatus("Active");
    setDialogOpen(true);
  };

  const openEdit = (record: RecordItem) => {
    setEditingId(record.id);
    setDraftName(record.name);
    setDraftOwner(record.owner);
    setDraftStatus(record.status);
    setDialogOpen(true);
  };

  const saveRecord = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const name = draftName.trim();
    const owner = draftOwner.trim();
    if (!name || !owner) return;

    if (editingId) {
      setRecords((current) => current.map((record) => record.id === editingId
        ? { ...record, name, owner, status: draftStatus as RecordItem["status"], updated: "Just now" }
        : record));
      setSelectedId(editingId);
      setNotice("Record updated in this preview.");
    } else {
      const id = `REC-${1048 + records.length + 1}`;
      setRecords((current) => [{ id, name, owner, status: draftStatus as RecordItem["status"], updated: "Just now" }, ...current]);
      setSelectedId(id);
      setNotice("Record created in this preview.");
    }
    setDialogOpen(false);
  };

  const navigation = [{ items: [
    { id: "overview", label: "Overview", href: "#overview", icon: <LayoutDashboard size={18} /> },
    { id: "records", label: "Records", href: "#records", current: true, icon: <ClipboardList size={18} /> },
    { id: "team", label: "Team", href: "#team", icon: <Users size={18} /> },
    { id: "settings", label: "Settings", href: "#settings", icon: <Settings size={18} /> },
  ] }];

  return (
    <ApplicationShell brand={<span className="font-semibold">Workspace</span>} variant="sidebar" navigation={navigation}>
      <PageLayout
        title="Records"
        description="Search, review and maintain the records in your workspace."
        width="wide"
        actions={<Button onClick={openCreate}>Create record</Button>}
        aside={
          <section aria-labelledby="record-detail-title" className="rounded-xl border border-border bg-surface p-4">
            <div className="flex items-start justify-between gap-3">
              <div>
                <h2 id="record-detail-title" className="text-sm font-semibold">Record details</h2>
                <p className="mt-1 text-xs text-foreground-secondary">Selected record</p>
              </div>
              {selectedRecord && <span className="rounded-full bg-surface-muted px-2.5 py-1 text-xs text-foreground-secondary">{selectedRecord.status}</span>}
            </div>
            {selectedRecord ? <>
              <h3 className="mt-5 text-base font-semibold">{selectedRecord.name}</h3>
              <dl className="mt-4 space-y-3 text-sm">
                <div><dt className="text-xs text-foreground-tertiary">Record ID</dt><dd className="mt-1 font-medium tabular-nums">{selectedRecord.id}</dd></div>
                <div><dt className="text-xs text-foreground-tertiary">Owner</dt><dd className="mt-1 font-medium">{selectedRecord.owner}</dd></div>
                <div><dt className="text-xs text-foreground-tertiary">Last updated</dt><dd className="mt-1 font-medium">{selectedRecord.updated}</dd></div>
              </dl>
              <Button className="mt-5 w-full" variant="outline" onClick={() => openEdit(selectedRecord)}>Edit record</Button>
            </> : <p className="mt-5 text-sm text-foreground-secondary">Choose a record to review its details.</p>}
          </section>
        }
      >
        <div className="space-y-4">
          <div className="flex flex-col gap-3 sm:flex-row">
            <div className="min-w-0 flex-1">
              <Input label="Search records" value={query} onChange={(event) => setQuery(event.currentTarget.value)} placeholder="Search by name, owner or ID" />
            </div>
            <div className="sm:w-48">
              <Select label="Status" value={statusFilter} onChange={(event) => setStatusFilter(event.target.value)} options={[
                { label: "All statuses", value: "all" },
                { label: "Active", value: "active" },
                { label: "Draft", value: "draft" },
                { label: "Archived", value: "archived" },
              ]} />
            </div>
          </div>
          {notice && <p role="status" className="text-sm text-foreground-secondary">{notice}</p>}
          <div className="overflow-hidden rounded-xl border border-border bg-surface">
            <div className="flex items-center justify-between gap-3 border-b border-border px-4 py-3">
              <h2 className="text-sm font-semibold">All records</h2>
              <span className="text-xs tabular-nums text-foreground-tertiary">{visibleRecords.length} of {records.length}</span>
            </div>
            {visibleRecords.length ? <div className="overflow-x-auto">
              <table className="w-full min-w-[38rem] border-collapse text-left text-sm">
                <thead className="bg-surface-muted text-xs text-foreground-secondary">
                  <tr><th scope="col" className="px-4 py-3 font-medium">Name</th><th scope="col" className="px-4 py-3 font-medium">Owner</th><th scope="col" className="px-4 py-3 font-medium">Status</th><th scope="col" className="px-4 py-3 font-medium">Updated</th></tr>
                </thead>
                <tbody className="divide-y divide-border">
                  {visibleRecords.map((record) => <tr key={record.id} aria-selected={selectedId === record.id} className={selectedId === record.id ? "bg-surface-muted/70" : ""}>
                    <td className="px-4 py-3"><button type="button" onClick={() => setSelectedId(record.id)} className="text-left font-medium text-foreground hover:text-primary focus-visible:rounded focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus">{record.name}<span className="mt-1 block text-xs font-normal text-foreground-tertiary">{record.id}</span></button></td>
                    <td className="px-4 py-3 text-foreground-secondary">{record.owner}</td>
                    <td className="px-4 py-3"><span className="inline-flex rounded-full bg-surface-muted px-2.5 py-1 text-xs">{record.status}</span></td>
                    <td className="px-4 py-3 text-foreground-secondary">{record.updated}</td>
                  </tr>)}
                </tbody>
              </table>
            </div> : <div className="px-5 py-12 text-center"><h3 className="text-sm font-semibold">No matching records</h3><p className="mt-1 text-sm text-foreground-secondary">Change the search or status filter.</p><Button className="mt-4" size="sm" variant="outline" onClick={() => { setQuery(""); setStatusFilter("all"); }}>Clear filters</Button></div>}
          </div>
        </div>
      </PageLayout>
      <Dialog open={dialogOpen} onClose={() => setDialogOpen(false)} title={editingId ? "Edit record" : "Create record"} description="Changes are kept in this interactive preview only.">
        <form onSubmit={saveRecord} className="space-y-4">
          <Input label="Record name" value={draftName} onChange={(event) => setDraftName(event.currentTarget.value)} required autoFocus />
          <Input label="Owner" value={draftOwner} onChange={(event) => setDraftOwner(event.currentTarget.value)} required />
          <Select label="Status" value={draftStatus} onChange={(event) => setDraftStatus(event.target.value)} options={[
            { label: "Active", value: "Active" },
            { label: "Draft", value: "Draft" },
            { label: "Archived", value: "Archived" },
          ]} />
          <div className="flex flex-wrap justify-end gap-2 pt-2">
            <Button type="button" variant="outline" onClick={() => setDialogOpen(false)}>Cancel</Button>
            <Button type="submit">{editingId ? "Save changes" : "Create record"}</Button>
          </div>
        </form>
      </Dialog>
    </ApplicationShell>
  );
}
