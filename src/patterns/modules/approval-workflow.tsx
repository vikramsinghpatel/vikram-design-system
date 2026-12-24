import { useState } from "react";
import { Badge, Button, Card } from "../../components/ui";

export function ApprovalWorkflow() {
  const [status, setStatus] = useState("Pending review");
  return <div className="space-y-4"><Card variant="subtle"><div className="flex items-start justify-between gap-3"><div><p className="text-xs font-semibold">Purchase request · PR-1048</p><p className="mt-1 text-[11px] text-foreground-secondary">Submitted by Maya Sharma · 23 Dec 2026</p></div><Badge tone={status === "Approved" ? "success" : status === "Rejected" ? "danger" : "warning"}>{status}</Badge></div><div className="mt-4 grid grid-cols-2 gap-3"><div><p className="text-[10px] text-foreground-tertiary">Requested amount</p><p className="mt-1 text-lg font-semibold">₹48,500</p></div><div><p className="text-[10px] text-foreground-tertiary">Department</p><p className="mt-1 text-sm font-medium">Operations</p></div></div></Card><div className="flex flex-wrap gap-2"><Button size="sm" onClick={() => setStatus("Approved")} disabled={status === "Approved"}>Approve request</Button><Button size="sm" variant="outline" onClick={() => setStatus("Rejected")} disabled={status === "Rejected"}>Reject</Button><Button size="sm" variant="ghost" onClick={() => setStatus("Pending review")}>Reset</Button></div></div>;
}
