import { useState } from "react";
import { Badge } from "../../components/ui";

export function SessionManagementPattern() {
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
