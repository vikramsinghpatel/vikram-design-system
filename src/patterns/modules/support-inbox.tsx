import { useMemo, useState } from "react";
import { Badge, Select } from "../../components/ui";

type TicketStatus = "Open" | "Pending" | "Resolved";
type SupportTicket = {
  id: string;
  subject: string;
  person: string;
  status: TicketStatus;
  time: string;
  description: string;
};

const initialTickets: SupportTicket[] = [
  { id: "#4821", subject: "Unable to update billing details", person: "Maya Sharma", status: "Open", time: "12 min ago", description: "The customer cannot save a new payment method from workspace billing settings." },
  { id: "#4819", subject: "Need help with team permissions", person: "Aarav Mehta", status: "Pending", time: "1 hour ago", description: "The customer needs clarification about which role can invite and manage team members." },
  { id: "#4815", subject: "Invoice download issue", person: "Ishita Rao", status: "Resolved", time: "Yesterday", description: "The customer reported that a previous invoice link was not opening." },
];

export function SupportInbox() {
  const [filter, setFilter] = useState("open");
  const [tickets, setTickets] = useState(initialTickets);
  const [selectedId, setSelectedId] = useState(initialTickets[0].id);

  const filtered = useMemo(
    () => tickets.filter((ticket) => filter === "all" || ticket.status.toLowerCase() === filter),
    [filter, tickets],
  );
  const selectedTicket = filtered.find((ticket) => ticket.id === selectedId) ?? filtered[0];

  const updateSelectedStatus = () => {
    if (!selectedTicket) return;
    const nextStatus: TicketStatus = selectedTicket.status === "Resolved" ? "Open" : "Resolved";
    setTickets((current) => current.map((ticket) =>
      ticket.id === selectedTicket.id ? { ...ticket, status: nextStatus } : ticket,
    ));
  };

  return (
    <div className="space-y-3">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <p className="text-sm font-semibold">Support requests</p>
        <Select
          label="Ticket status"
          hideLabel
          value={filter}
          onChange={(event) => setFilter(event.target.value)}
          options={[
            { label: "Open", value: "open" },
            { label: "Pending", value: "pending" },
            { label: "Resolved", value: "resolved" },
            { label: "All tickets", value: "all" },
          ]}
        />
      </div>
      <div className="grid min-w-0 gap-3 md:grid-cols-[minmax(0,1fr)_minmax(0,1.2fr)]">
        <div className="min-w-0 divide-y divide-border rounded-lg border border-border">
          {filtered.map((ticket) => (
            <button
              key={ticket.id}
              type="button"
              aria-pressed={selectedTicket?.id === ticket.id}
              onClick={() => setSelectedId(ticket.id)}
              className={`block w-full p-3 text-left transition-colors hover:bg-surface-muted focus-visible:outline-2 focus-visible:outline-inset focus-visible:outline-focus ${selectedTicket?.id === ticket.id ? "bg-surface-muted" : ""}`}
            >
              <span className="block text-sm font-medium">{ticket.subject}</span>
              <span className="mt-1 block text-sm text-foreground-secondary">{ticket.id} · {ticket.person}</span>
              <span className="mt-2 flex items-center justify-between gap-2">
                <Badge tone={ticket.status === "Open" ? "warning" : ticket.status === "Resolved" ? "success" : "neutral"}>{ticket.status}</Badge>
                <span className="text-xs text-foreground-tertiary">{ticket.time}</span>
              </span>
            </button>
          ))}
          {!filtered.length && <p className="p-5 text-center text-sm text-foreground-secondary">No tickets in this view.</p>}
        </div>
        <section aria-label="Selected support ticket" aria-live="polite" className="min-w-0 rounded-lg border border-border p-4">
          {selectedTicket ? (
            <>
              <div className="flex flex-wrap items-start justify-between gap-2">
                <div>
                  <p className="text-xs text-foreground-tertiary">{selectedTicket.id} · {selectedTicket.time}</p>
                  <h3 className="mt-1 text-sm font-semibold">{selectedTicket.subject}</h3>
                  <p className="mt-1 text-sm text-foreground-secondary">From {selectedTicket.person}</p>
                </div>
                <Badge tone={selectedTicket.status === "Open" ? "warning" : selectedTicket.status === "Resolved" ? "success" : "neutral"}>{selectedTicket.status}</Badge>
              </div>
              <p className="mt-4 text-sm leading-5 text-foreground-secondary">{selectedTicket.description}</p>
              <button
                type="button"
                onClick={updateSelectedStatus}
                className="mt-4 rounded-md border border-border px-3 py-2 text-sm font-medium hover:bg-surface-muted focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus"
              >
                {selectedTicket.status === "Resolved" ? "Reopen ticket" : "Mark as resolved"}
              </button>
            </>
          ) : (
            <p className="text-sm text-foreground-secondary">Choose a ticket to review its details.</p>
          )}
        </section>
      </div>
      <p className="text-sm text-foreground-tertiary">Ticket selection and status changes are local demo interactions; no support system is connected.</p>
    </div>
  );
}
