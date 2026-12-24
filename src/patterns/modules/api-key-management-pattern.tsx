import { useState } from "react";
import { Button } from "../../components/ui";

export function ApiKeyManagementPattern() {
  const [keys, setKeys] = useState([{ id: 1, name: "Production API", value: "sk_live_demo_••••••••••••8f2a", created: "12 Dec 2026", visible: false, active: true }, { id: 2, name: "Staging integration", value: "sk_test_demo_••••••••••••3c91", created: "08 Dec 2026", visible: false, active: true }]);
  const [name, setName] = useState("");
  const [notice, setNotice] = useState("");
  const create = () => { if (!name.trim()) { setNotice("Enter a key name."); return; } setKeys((items) => [...items, { id: Date.now(), name: name.trim(), value: "sk_demo_••••••••••••" + Math.random().toString(16).slice(2, 6), created: "Just now", visible: false, active: true }]); setName(""); setNotice("Demo key created. Copy it now in a real application."); };
  return <div className="space-y-3">
    <div className="flex flex-col gap-2 sm:flex-row"><input aria-label="API key name" value={name} onChange={(e) => setName(e.target.value)} placeholder="e.g. Reporting integration" className="h-9 min-w-0 flex-1 rounded-md border border-border bg-surface px-3 text-xs" /><Button size="sm" onClick={create}>Create API key</Button></div>
    <div className="divide-y divide-border rounded-lg border border-border">{keys.map((key) => <div key={key.id} className="space-y-2 p-3"><div className="flex flex-wrap items-center justify-between gap-2"><span className="text-xs font-medium">{key.name}</span><span className="text-[11px] text-foreground-secondary">{key.active ? "Active" : "Revoked"}</span></div><code className="block break-all rounded bg-surface-muted p-2 text-[11px]">{key.value}</code><div className="flex gap-3 text-[11px]"><span className="text-foreground-tertiary">Created {key.created}</span><button type="button" disabled={!key.active} className="underline disabled:opacity-40" onClick={() => setKeys((items) => items.map((item) => item.id === key.id ? { ...item, active: false } : item))}>Revoke key</button></div></div>)}</div>
    {notice && <p role="status" className="text-xs text-foreground-secondary">{notice}</p>}
    <p className="text-[10px] text-foreground-tertiary">Illustrative keys only. No real credentials are generated or connected.</p>
  </div>;
}
