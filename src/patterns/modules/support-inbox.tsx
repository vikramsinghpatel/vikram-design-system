import { useState } from "react";
import { Badge, Select } from "../../components/ui";

export function SupportInbox() {
  const [filter, setFilter] = useState("open");
  const tickets = [{id:"#4821",subject:"Unable to update billing details",person:"Maya Sharma",status:"Open",time:"12 min ago"},{id:"#4819",subject:"Need help with team permissions",person:"Aarav Mehta",status:"Pending",time:"1 hour ago"},{id:"#4815",subject:"Invoice download issue",person:"Ishita Rao",status:"Resolved",time:"Yesterday"}];
  const filtered = tickets.filter((ticket) => filter === "all" || ticket.status.toLowerCase() === filter);
  return <div className="space-y-3"><div className="flex flex-wrap items-center justify-between gap-2"><p className="text-xs font-semibold">Support requests</p><Select label="Ticket status" hideLabel value={filter} onChange={(e) => setFilter(e.target.value)} options={[{label:"Open",value:"open"},{label:"Pending",value:"pending"},{label:"Resolved",value:"resolved"},{label:"All tickets",value:"all"}]} /></div><div className="divide-y divide-border rounded-lg border border-border">{filtered.map((ticket) => <div key={ticket.id} className="flex flex-wrap items-center justify-between gap-3 p-3"><div><p className="text-xs font-medium">{ticket.subject}</p><p className="mt-1 text-[11px] text-foreground-secondary">{ticket.id} · {ticket.person} · {ticket.time}</p></div><Badge tone={ticket.status === "Open" ? "warning" : ticket.status === "Resolved" ? "success" : "neutral"}>{ticket.status}</Badge></div>)}{!filtered.length && <p className="p-5 text-center text-xs text-foreground-secondary">No tickets in this view.</p>}</div></div>;
}
