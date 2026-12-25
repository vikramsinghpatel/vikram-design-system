import { useState } from "react";
import { Select } from "../../components/ui";

export function AuditLogPattern() {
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
    <p className="sr-only" role="status" aria-live="polite">{filtered.length} {filtered.length === 1 ? "audit event" : "audit events"} found.</p>
    <div className="flex flex-wrap gap-2"><input aria-label="Search audit events" value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Search activity" className="h-9 min-w-0 flex-1 rounded-md border border-border bg-surface px-3 text-sm" /><Select label="Audit event type" hideLabel value={filter} className="w-40" options={["All events", "Settings", "Members", "Data", "Access"].map((item) => ({ label: item, value: item }))} onChange={(event) => setFilter(event.target.value)} /></div>
    <div className="divide-y divide-border rounded-lg border border-border">{filtered.map((e) => <div key={`${e.actor}-${e.action}-${e.target}`} className="flex flex-wrap items-start justify-between gap-2 p-3 text-sm"><div><p className="font-medium">{e.action}</p><p className="mt-1 text-foreground-secondary">{e.actor} · {e.target}</p></div><div className="text-right"><span className="rounded bg-surface-muted px-2 py-1">{e.type}</span><p className="mt-2 text-foreground-tertiary">{e.time}</p></div></div>)}{filtered.length === 0 && <p className="p-5 text-center text-sm text-foreground-secondary">No matching events.</p>}</div>
    <p className="text-sm text-foreground-tertiary">Sample audit data for layout demonstration; not a tamper-proof activity record.</p>
  </div>;
}
