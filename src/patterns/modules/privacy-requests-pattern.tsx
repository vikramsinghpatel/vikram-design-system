import { useState } from "react";
import { Badge, Button } from "../../components/ui";

export function PrivacyRequestsPattern() {
  const [kind, setKind] = useState("Access my data");
  const [requests, setRequests] = useState([{ id: "PR-1042", kind: "Correct my data", status: "In review" }]);
  const [notice, setNotice] = useState("");
  const submit = () => { const id = "PR-" + (1043 + requests.length - 1); setRequests((items) => [...items, { id, kind, status: "Received" }]); setNotice("Privacy request submitted in this demo."); };
  return <div className="space-y-3">
    <div className="rounded-lg border border-border p-3"><p className="text-xs font-medium">Your data rights</p><p className="mt-1 text-[11px] text-foreground-secondary">Submit a request to access, correct or delete personal data, or ask about processing.</p><label className="mt-3 block space-y-1 text-xs font-medium">Request type<select aria-label="Privacy request type" value={kind} onChange={(e) => setKind(e.target.value)} className="h-9 w-full rounded-md border border-border bg-surface px-3 font-normal"><option>Access my data</option><option>Correct my data</option><option>Delete my data</option><option>Ask about data processing</option></select></label><Button className="mt-3" size="sm" onClick={submit}>Submit request</Button></div>
    <div className="space-y-2"><p className="text-xs font-medium">Request history</p>{requests.map((r) => <div key={r.id} data-testid={`privacy-request-${r.id}`} className="flex flex-wrap items-center justify-between gap-2 rounded-md border border-border p-3 text-xs"><span>{r.kind} <span className="ml-2 text-foreground-tertiary">{r.id}</span></span><Badge>{r.status}</Badge></div>)}</div>
    {notice && <p role="status" className="text-xs text-foreground-secondary">{notice}</p>}
    <p className="text-[10px] text-foreground-tertiary">Request tracking prototype only; no identity verification or legal request processing is connected.</p>
  </div>;
}
