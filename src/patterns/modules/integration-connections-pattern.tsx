import { useState } from "react";
import { Button } from "../../components/ui";

export function IntegrationConnectionsPattern() {
  const [items, setItems] = useState([{ id: "slack", name: "Slack", detail: "Team notifications", connected: true }, { id: "github", name: "GitHub", detail: "Repository activity", connected: false }, { id: "google", name: "Google Drive", detail: "File storage", connected: false }, { id: "stripe", name: "Stripe", detail: "Billing events", connected: true }]);
  const [filter, setFilter] = useState("All");
  const filtered = items.filter((item) => filter === "All" || (filter === "Connected" ? item.connected : !item.connected));
  return <div className="space-y-3">
    <div className="flex items-center justify-between gap-2"><p className="text-xs font-medium">Available integrations</p><select aria-label="Integration filter" value={filter} onChange={(e) => setFilter(e.target.value)} className="h-8 rounded-md border border-border bg-surface px-2 text-xs"><option>All</option><option>Connected</option><option>Not connected</option></select></div>
    <div className="grid gap-2 sm:grid-cols-2">{filtered.map((item) => <div key={item.id} className="flex items-center justify-between gap-2 rounded-lg border border-border p-3"><div><p className="text-xs font-medium">{item.name}</p><p className="mt-1 text-[11px] text-foreground-secondary">{item.detail}</p><p className="mt-1 text-[10px] text-foreground-tertiary">{item.connected ? "Connected" : "Not connected"}</p></div><Button size="sm" variant="outline" onClick={() => setItems((all) => all.map((entry) => entry.id === item.id ? { ...entry, connected: !entry.connected } : entry))}>{item.connected ? "Disconnect" : "Connect"}</Button></div>)}</div>
    <p className="text-[10px] text-foreground-tertiary">Connection states are simulated; OAuth and third-party permissions are not invoked.</p>
  </div>;
}
