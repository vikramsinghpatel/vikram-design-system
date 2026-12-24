import { useState } from "react";
import { Badge, Button, Input, Select } from "../../components/ui";
import { directoryRecords } from "../support";

export function ListDetailPattern() {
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
