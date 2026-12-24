import { X } from "lucide-react";
import { useState, type FormEvent } from "react";
import { Badge, Button, Input } from "../../components/ui";

export function InviteTeamPattern() {
  const [email, setEmail] = useState("");
  const [invites, setInvites] = useState(["priya@acme.com", "rahul@acme.com"]);
  const submit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const next = email.trim().toLowerCase();
    if (next && !invites.includes(next)) setInvites((current) => [...current, next]);
    setEmail("");
  };
  return <form onSubmit={submit} className="space-y-4">
    <div className="flex flex-col gap-2 sm:flex-row sm:items-end"><div className="min-w-0 flex-1"><Input label="Work email" type="email" placeholder="teammate@company.com" value={email} onChange={(event) => setEmail(event.target.value)} required /></div><Button type="submit" size="md" disabled={!email.trim()}>Add invite</Button></div>
    <div className="rounded-lg border border-border"><div className="flex items-center justify-between border-b border-border px-3 py-2.5"><p className="text-xs font-semibold">Pending invitations</p><Badge>{invites.length} pending</Badge></div>{invites.length ? <ul className="divide-y divide-border">{invites.map((invite) => <li key={invite} className="flex items-center justify-between gap-3 px-3 py-2.5"><span className="truncate text-xs">{invite}</span><div className="flex items-center gap-2"><Badge tone="warning">Pending</Badge><button type="button" onClick={() => setInvites((current) => current.filter((item) => item !== invite))} aria-label={`Remove invitation for ${invite}`} className="rounded p-1 text-foreground-tertiary hover:bg-surface-muted hover:text-foreground focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus"><X aria-hidden="true" className="size-4" /></button></div></li>)}</ul> : <p className="px-3 py-6 text-center text-xs text-foreground-secondary">No pending invitations.</p>}</div>
  </form>;
}
