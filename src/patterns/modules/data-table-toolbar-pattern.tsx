import { useMemo, useState } from "react";
import { Badge, Button, EmptyState, Input, Select } from "../../components/ui";

const orders = [
  { id: "ORD-2048", customer: "Aarav Mehta", date: "18 Dec 2026", amount: 24800, status: "Paid" },
  { id: "ORD-2047", customer: "Maya Sharma", date: "17 Dec 2026", amount: 12600, status: "Pending" },
  { id: "ORD-2046", customer: "Rohan Kapoor", date: "16 Dec 2026", amount: 38200, status: "Paid" },
  { id: "ORD-2045", customer: "Ishita Rao", date: "15 Dec 2026", amount: 9400, status: "Refunded" },
  { id: "ORD-2044", customer: "Kabir Joshi", date: "14 Dec 2026", amount: 17800, status: "Paid" },
  { id: "ORD-2043", customer: "Ananya Das", date: "13 Dec 2026", amount: 21500, status: "Pending" },
];

export function DataTableToolbarPattern() {
  const [query, setQuery] = useState("");
  const [status, setStatus] = useState("all");
  const [sortDirection, setSortDirection] = useState<"asc" | "desc">("desc");
  const [page, setPage] = useState(1);
  const filtered = useMemo(() => orders.filter((order) =>
    (status === "all" || order.status === status) &&
    (order.id + " " + order.customer).toLowerCase().includes(query.toLowerCase())
  ).sort((a, b) => (a.amount - b.amount) * (sortDirection === "asc" ? 1 : -1)), [query, status, sortDirection]);
  const pageSize = 3;
  const totalPages = Math.max(1, Math.ceil(filtered.length / pageSize));
  const visible = filtered.slice((page - 1) * pageSize, page * pageSize);
  return <div className="space-y-3">
    <div className="grid gap-2 sm:grid-cols-[1fr_140px]">
      <Input label="Search orders" placeholder="Order ID or customer…" value={query} onChange={(event) => { setQuery(event.target.value); setPage(1); }} />
      <Select label="Payment status" value={status} onChange={(event) => { setStatus(event.target.value); setPage(1); }} options={[{label:"All statuses",value:"all"},{label:"Paid",value:"Paid"},{label:"Pending",value:"Pending"},{label:"Refunded",value:"Refunded"}]} />
    </div>
    <div className="overflow-x-auto rounded-lg border border-border">
      <table className="w-full min-w-[430px] border-collapse text-left text-xs">
        <thead className="bg-surface-muted"><tr><th scope="col" className="px-3 py-2.5 font-medium text-foreground-secondary">Order</th><th scope="col" className="px-3 py-2.5 font-medium text-foreground-secondary">Customer</th><th scope="col" className="px-3 py-2.5 text-right"><button type="button" aria-label="Sort amount" onClick={() => setSortDirection((value) => value === "asc" ? "desc" : "asc")} className="font-medium text-foreground-secondary hover:text-foreground">Amount {sortDirection === "asc" ? "↑" : "↓"}</button></th><th scope="col" className="px-3 py-2.5 font-medium text-foreground-secondary">Status</th></tr></thead>
        <tbody className="divide-y divide-border">
          {visible.map((order) => <tr key={order.id}><td className="px-3 py-3 font-medium">{order.id}<p className="mt-0.5 text-[10px] font-normal text-foreground-tertiary">{order.date}</p></td><td className="px-3 py-3">{order.customer}</td><td className="px-3 py-3 text-right tabular-nums">₹{order.amount.toLocaleString("en-IN")}</td><td className="px-3 py-3"><Badge tone={order.status === "Paid" ? "success" : order.status === "Pending" ? "warning" : "danger"}>{order.status}</Badge></td></tr>)}
          {!visible.length && <tr><td colSpan={4} className="p-5"><EmptyState title="No matching orders" description="Adjust the search or status filter." /></td></tr>}
        </tbody>
      </table>
    </div>
    <div className="flex items-center justify-between gap-3"><span className="text-[11px] text-foreground-secondary">{filtered.length ? "Showing " + ((page - 1) * pageSize + 1) + "–" + Math.min(page * pageSize, filtered.length) + " of " + filtered.length : "No results"}</span><div className="flex items-center gap-2"><Button size="sm" variant="outline" disabled={page <= 1} onClick={() => setPage((value) => value - 1)}>Previous</Button><span className="text-[11px] tabular-nums text-foreground-secondary">{page} / {totalPages}</span><Button size="sm" variant="outline" disabled={page >= totalPages} onClick={() => setPage((value) => value + 1)}>Next</Button></div></div>
  </div>;
}
