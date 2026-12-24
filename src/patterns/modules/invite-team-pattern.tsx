import { useState, type FormEvent } from "react";
import { X } from "lucide-react";
import { Badge, Button, Input } from "../../components/ui";

export function InviteTeamPattern() {
  const [email, setEmail] = useState("");
  const [invites, setInvites] = useState(["priya@acme.com", "rahul@acme.com"]);
  const [notice, setNotice] = useState("");

  const submit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const next = email.trim().toLowerCase();
    if (!next) {
      setNotice("Enter a work email address.");
      return;
    }
    if (invites.some((invite) => invite.toLowerCase() === next)) {
      setNotice("An invitation for this email is already pending.");
      return;
    }
    setInvites((current) => [...current, next]);
    setEmail("");
    setNotice(`Invitation added for ${next} in this demo.`);
  };

  const removeInvite = (invite: string) => {
    setInvites((current) => current.filter((item) => item !== invite));
    setNotice(`Invitation for ${invite} removed from this demo.`);
  };

  return (
    <div className="space-y-4">
      <form onSubmit={submit} className="flex flex-col gap-2 sm:flex-row sm:items-end">
        <div className="min-w-0 flex-1">
          <Input
            label="Work email"
            type="email"
            placeholder="teammate@company.com"
            value={email}
            onChange={(event) => {
              setEmail(event.target.value);
              setNotice("");
            }}
            required
          />
        </div>
        <Button type="submit" size="md" disabled={!email.trim()}>Add invite</Button>
      </form>
      <div className="rounded-lg border border-border">
        <div className="flex items-center justify-between border-b border-border px-3 py-2.5">
          <p className="text-sm font-semibold">Pending invitations</p>
          <Badge>{invites.length} pending</Badge>
        </div>
        {invites.length ? (
          <ul className="divide-y divide-border">
            {invites.map((invite) => (
              <li key={invite} className="flex items-center justify-between gap-3 px-3 py-2.5">
                <span className="truncate text-sm">{invite}</span>
                <div className="flex items-center gap-2">
                  <Badge tone="warning">Pending</Badge>
                  <button
                    type="button"
                    onClick={() => removeInvite(invite)}
                    aria-label={`Remove invitation for ${invite}`}
                    className="rounded p-1 text-foreground-tertiary hover:bg-surface-muted hover:text-foreground focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus"
                  >
                    <X aria-hidden="true" className="size-4" />
                  </button>
                </div>
              </li>
            ))}
          </ul>
        ) : (
          <p className="px-3 py-6 text-center text-sm text-foreground-secondary">No pending invitations.</p>
        )}
      </div>
      {notice && <p role="status" className="rounded-md bg-surface-muted p-3 text-sm text-foreground-secondary">{notice}</p>}
      <p className="text-sm text-foreground-tertiary">Invitation changes are local demo interactions; no email is sent.</p>
    </div>
  );
}
