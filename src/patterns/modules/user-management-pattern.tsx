import { useState } from "react";
import { Badge } from "../../components/ui";
import { type MemberRecord } from "../support";

export function UserManagementPattern() {
  const [members, setMembers] = useState<MemberRecord[]>([
    { id: 1, name: "Aarav Mehta", email: "aarav@example.com", role: "Admin", status: "Active" },
    { id: 2, name: "Maya Sharma", email: "maya@example.com", role: "Editor", status: "Active" },
    { id: 3, name: "Rohan Kapoor", email: "rohan@example.com", role: "Viewer", status: "Active" },
  ]);
  const [query, setQuery] = useState("");
  const visible = members.filter((member) => `${member.name} ${member.email}`.toLowerCase().includes(query.toLowerCase()));
  return <div className="space-y-3">
    <div className="grid gap-2 sm:grid-cols-[1fr_auto]"><input aria-label="Search members" value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Search members" className="h-9 rounded-md border border-border bg-surface px-3 text-xs" /><span className="self-center text-xs text-foreground-secondary">{members.length} members</span></div>
    <div className="overflow-x-auto rounded-lg border border-border"><table className="w-full min-w-[540px] text-left text-xs"><thead className="bg-surface-muted text-foreground-secondary"><tr><th scope="col" className="p-3">Member</th><th scope="col" className="p-3">Role</th><th scope="col" className="p-3">Status</th><th scope="col" className="p-3">Access</th></tr></thead><tbody>{visible.map((member) => <tr key={member.id} className="border-t border-border"><td className="p-3"><span className="block font-medium">{member.name}</span><span className="text-foreground-secondary">{member.email}</span></td><td className="p-3"><select aria-label={`${member.name} role`} value={member.role} onChange={(event) => setMembers((items) => items.map((item) => item.id === member.id ? { ...item, role: event.target.value } : item))} className="rounded border border-border bg-surface p-1"><option>Admin</option><option>Editor</option><option>Viewer</option></select></td><td className="p-3"><Badge tone={member.status === "Active" ? "success" : "danger"}>{member.status}</Badge></td><td className="p-3"><button type="button" className="text-foreground-secondary underline" onClick={() => setMembers((items) => items.map((item) => item.id === member.id ? { ...item, status: item.status === "Suspended" ? "Active" : "Suspended" } : item))}>{member.status === "Suspended" ? "Reactivate" : "Suspend"}</button></td></tr>)}</tbody></table></div>
    {!visible.length && <p className="rounded-md bg-surface-muted p-4 text-center text-xs text-foreground-secondary">No members match your search.</p>}
    <p className="text-[10px] text-foreground-tertiary">Membership administration only. Use the Invite team members pattern for invitations; this view manages existing access and roles.</p>
  </div>;
}
