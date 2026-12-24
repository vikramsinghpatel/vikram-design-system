import { useMemo, useState } from "react";
import { Badge, Select } from "../../components/ui";
import { DataTable } from "../../../packages/react/src/patterns";

const orders = [
  { id: "ORD-2048", customer: "Aarav Mehta", date: "18 Dec 2026", amount: 24800, status: "Paid" },
  { id: "ORD-2047", customer: "Maya Sharma", date: "17 Dec 2026", amount: 12600, status: "Pending" },
  { id: "ORD-2046", customer: "Rohan Kapoor", date: "16 Dec 2026", amount: 38200, status: "Paid" },
  { id: "ORD-2045", customer: "Ishita Rao", date: "15 Dec 2026", amount: 9400, status: "Refunded" },
  { id: "ORD-2044", customer: "Kabir Joshi", date: "14 Dec 2026", amount: 17800, status: "Paid" },
  { id: "ORD-2043", customer: "Ananya Das", date: "13 Dec 2026", amount: 21500, status: "Pending" },
];

const columns = [
  {
    id: "order",
    header: "Order",
    renderCell: (order: (typeof orders)[number]) => (
      <div className="font-medium">{order.id}<p className="mt-0.5 text-[10px] font-normal text-foreground-tertiary">{order.date}</p></div>
    ),
  },
  {
    id: "customer",
    header: "Customer",
    renderCell: (order: (typeof orders)[number]) => order.customer,
  },
  {
    id: "amount",
    header: "Amount",
    align: "right" as const,
    sortable: true,
    getSortValue: (order: (typeof orders)[number]) => order.amount,
    renderCell: (order: (typeof orders)[number]) => <span className="tabular-nums">₹{order.amount.toLocaleString("en-IN")}</span>,
  },
  {
    id: "status",
    header: "Status",
    renderCell: (order: (typeof orders)[number]) => (
      <Badge tone={order.status === "Paid" ? "success" : order.status === "Pending" ? "warning" : "danger"}>{order.status}</Badge>
    ),
  },
];

export function DataTableToolbarPattern() {
  const [status, setStatus] = useState("all");
  const filtered = useMemo(
    () => orders.filter((order) => status === "all" || order.status === status),
    [status],
  );

  return (
    <div className="space-y-3">
      <div className="max-w-52">
        <Select
          label="Filter by payment status"
          value={status}
          onChange={(event) => setStatus(event.target.value)}
          options={[
            { label: "All statuses", value: "all" },
            { label: "Paid", value: "Paid" },
            { label: "Pending", value: "Pending" },
            { label: "Refunded", value: "Refunded" },
          ]}
        />
      </div>
      <DataTable
        rows={filtered}
        columns={columns}
        getRowKey={(order) => order.id}
        getSearchText={(order) => `${order.id} ${order.customer} ${order.status}`}
        caption="Customer orders with payment status"
        pageSize={3}
        emptyState="No orders match this payment status."
      />
    </div>
  );
}
