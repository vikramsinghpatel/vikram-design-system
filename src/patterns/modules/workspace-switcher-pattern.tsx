import { useState } from "react";
import { Button, Switch } from "../../components/ui";

export function WorkspaceSwitcherPattern() {
  const [active, setActive] = useState("Northstar Studio");
  const [workspaces, setWorkspaces] = useState(["Northstar Studio", "Brightside Labs", "Fieldwork Co."]);
  const [name, setName] = useState("");
  const [notice, setNotice] = useState("");
  const add = () => { const value = name.trim(); if (!value) { setNotice("Enter a workspace name."); return; } if (workspaces.some((w) => w.toLowerCase() === value.toLowerCase())) { setNotice("That workspace already exists."); return; } setWorkspaces((items) => [...items, value]); setActive(value); setName(""); setNotice("Workspace created and selected in this demo."); };
  return <div className="max-w-lg space-y-3">
    <div className="rounded-lg border border-border p-3"><p className="text-[11px] text-foreground-secondary">Current workspace</p><p className="mt-1 text-sm font-semibold">{active}</p><p className="mt-1 text-[11px] text-foreground-secondary">Switch context without leaving the application.</p></div>
    <label className="block space-y-1 text-xs font-medium">Switch workspace<select aria-label="Switch workspace" value={active} onChange={(e) => { setActive(e.target.value); setNotice("Workspace context switched."); }} className="h-9 w-full rounded-md border border-border bg-surface px-3 font-normal">{workspaces.map((w) => <option key={w}>{w}</option>)}</select></label>
    <div className="flex flex-col gap-2 sm:flex-row"><input aria-label="New workspace name" value={name} onChange={(e) => setName(e.target.value)} placeholder="New workspace name" className="h-9 min-w-0 flex-1 rounded-md border border-border bg-surface px-3 text-xs" /><Button size="sm" onClick={add}>Create workspace</Button></div>
    {notice && <p role="status" className="text-xs text-foreground-secondary">{notice}</p>}
    <p className="text-[10px] text-foreground-tertiary">Demo context only; no organisation, membership or billing records are created.</p>
  </div>;
}
