import { useState } from "react";
import { Button } from "../../components/ui";

export function BillingInvoicesPattern() {
  const invoices = [{ id: "INV-2026-014", date: "01 Dec 2026", amount: "₹2,499.00", status: "Paid" }, { id: "INV-2026-013", date: "01 Nov 2026", amount: "₹2,499.00", status: "Paid" }, { id: "INV-2026-012", date: "01 Oct 2026", amount: "₹2,499.00", status: "Paid" }];
  const [method, setMethod] = useState("Visa ending 4242");
  const [notice, setNotice] = useState("");
  return <div className="space-y-4">
    <div className="grid gap-3 sm:grid-cols-2"><div className="rounded-lg border border-border p-3"><p className="text-xs text-foreground-secondary">Current plan</p><p className="mt-1 text-lg font-semibold">Business</p><p className="text-xs text-foreground-secondary">₹2,499 / month</p></div><div className="rounded-lg border border-border p-3"><p className="text-xs text-foreground-secondary">Next billing date</p><p className="mt-1 text-lg font-semibold">01 Jan 2027</p><p className="text-xs text-foreground-secondary">Auto-renewal enabled</p></div></div>
    <label className="block space-y-1 text-xs font-medium">Payment method<select aria-label="Payment method" value={method} onChange={(e) => setMethod(e.target.value)} className="h-9 w-full rounded-md border border-border bg-surface px-3 font-normal"><option>Visa ending 4242</option><option>UPI · alex@okaxis</option><option>Net banking</option></select></label>
    <div className="overflow-x-auto rounded-lg border border-border"><table className="w-full min-w-[440px] text-left text-xs"><thead className="bg-surface-muted"><tr><th className="p-3">Invoice</th><th className="p-3">Date</th><th className="p-3">Amount</th><th className="p-3">Status</th></tr></thead><tbody>{invoices.map((i) => <tr key={i.id} className="border-t border-border"><td className="p-3 font-medium">{i.id}</td><td className="p-3">{i.date}</td><td className="p-3">{i.amount}</td><td className="p-3">{i.status}</td></tr>)}</tbody></table></div>
    <Button size="sm" variant="outline" onClick={() => setNotice("Payment method preference updated in this demo.")}>Save payment preference</Button>
    {notice && <p role="status" className="text-xs text-foreground-secondary">{notice}</p>}
    <p className="text-[10px] text-foreground-tertiary">Sample billing records only. No payment method or subscription is changed.</p>
  </div>;
}
