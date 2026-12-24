import { useState } from "react";

export function UsageLimitsPattern() {
  const [period, setPeriod] = useState("This month");
  const metrics = [{ label: "Team members", used: 8, limit: 10, unit: "members" }, { label: "Projects", used: 24, limit: 50, unit: "projects" }, { label: "Storage", used: 7.2, limit: 10, unit: "GB" }, { label: "API requests", used: 82000, limit: 100000, unit: "requests" }];
  return <div className="space-y-3">
    <div className="flex flex-wrap items-center justify-between gap-2"><div><p className="text-xs font-medium">Business plan usage</p><p className="text-[11px] text-foreground-secondary">Usage resets on 01 Jan 2027</p></div><select aria-label="Usage period" value={period} onChange={(e) => setPeriod(e.target.value)} className="h-8 rounded-md border border-border bg-surface px-2 text-xs"><option>This month</option><option>Last month</option></select></div>
    <div className="grid gap-3 sm:grid-cols-2">{metrics.map((m) => <div key={m.label} className="rounded-lg border border-border p-3"><div className="flex justify-between gap-2 text-xs"><span className="font-medium">{m.label}</span><span className="text-foreground-secondary">{m.used.toLocaleString()} / {m.limit.toLocaleString()} {m.unit}</span></div><div role="progressbar" aria-label={`${m.label} usage`} aria-valuemin={0} aria-valuemax={100} aria-valuenow={m.limit > 0 ? Math.min(100, Math.max(0, m.used / m.limit * 100)) : 0} className="mt-3 h-2 overflow-hidden rounded-full bg-surface-muted"><div aria-hidden="true" className="h-full rounded-full bg-foreground" style={{ width: `${m.limit > 0 ? Math.min(100, Math.max(0, m.used / m.limit * 100)) : 0}%` }} /></div><p className="mt-2 text-[10px] text-foreground-tertiary">{m.limit > 0 ? Math.round(m.used / m.limit * 100) : 0}% used</p></div>)}</div>
    <p role="status" className="text-[11px] text-foreground-secondary">Showing sample usage for: {period.toLowerCase()}.</p>
    <p className="text-[10px] text-foreground-tertiary">Illustrative usage data; no metering service is connected.</p>
  </div>;
}
