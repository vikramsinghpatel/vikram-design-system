import { useState } from "react";
import { Badge } from "../../components/ui";

export function WebhookDeliveryPattern() {
  const [events, setEvents] = useState([{ id: "evt_2048", event: "invoice.paid", endpoint: "https://api.example.com/hooks/billing", status: "Failed", attempts: 3 }, { id: "evt_2047", event: "user.created", endpoint: "https://api.example.com/hooks/users", status: "Delivered", attempts: 1 }, { id: "evt_2046", event: "order.updated", endpoint: "https://api.example.com/hooks/orders", status: "Pending", attempts: 0 }]);
  const [filter, setFilter] = useState("All");
  const visible = events.filter((e) => filter === "All" || e.status === filter);
  return <div className="space-y-3">
    <div className="flex items-center justify-between gap-2"><p className="text-xs font-medium">Recent deliveries</p><select aria-label="Delivery status filter" value={filter} onChange={(e) => setFilter(e.target.value)} className="h-8 rounded-md border border-border bg-surface px-2 text-xs"><option>All</option><option>Failed</option><option>Delivered</option><option>Pending</option></select></div>
    <div className="divide-y divide-border rounded-lg border border-border">{visible.map((e) => <div key={e.id} data-testid={`webhook-event-${e.id}`} className="flex flex-wrap items-center justify-between gap-2 p-3"><div className="min-w-0"><p className="text-xs font-medium">{e.event}</p><p className="mt-1 break-all text-[10px] text-foreground-secondary">{e.endpoint}</p><p className="mt-1 text-[10px] text-foreground-tertiary">{e.id} · {e.attempts} attempts</p></div><div className="flex items-center gap-2"><Badge>{e.status}</Badge>{e.status === "Failed" && <button type="button" className="text-xs underline" onClick={() => { setFilter("All"); setEvents((all) => all.map((item) => item.id === e.id ? { ...item, status: "Pending", attempts: item.attempts + 1 } : item)); }}>Retry</button>}</div></div>)}</div>
    <p className="text-[10px] text-foreground-tertiary">Sample delivery records; retries do not send real HTTP requests.</p>
  </div>;
}
