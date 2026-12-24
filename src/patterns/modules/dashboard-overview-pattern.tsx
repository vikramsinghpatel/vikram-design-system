import { CreditCard, ShoppingBag, TrendingUp, Users } from "lucide-react";
import { Card, Progress } from "../../components/ui";

const metrics = [
  { label: "Total revenue", value: "₹8,42,500", change: "+12.8%", icon: CreditCard },
  { label: "Orders", value: "1,284", change: "+8.2%", icon: ShoppingBag },
  { label: "Active customers", value: "846", change: "+5.4%", icon: Users },
  { label: "Conversion rate", value: "4.82%", change: "+0.6%", icon: TrendingUp },
];

export function DashboardOverviewPattern() {
  return <div>
    <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-4">
      {metrics.map(({ label, value, change, icon: Icon }) => <Card key={label} padding="sm"><div className="flex items-center justify-between text-[11px] text-foreground-secondary"><span>{label}</span><Icon aria-hidden="true" className="size-4" /></div><p className="mt-3 text-xl font-semibold tracking-tight tabular-nums">{value}</p><p className="mt-1 text-[11px] text-success">{change} <span className="text-foreground-tertiary">vs last month</span></p></Card>)}
    </div>
    <div className="mt-4 grid gap-4 lg:grid-cols-[1.2fr_1fr]">
      <Card variant="subtle"><div className="flex items-center justify-between"><div><h3 className="text-xs font-semibold">Monthly target</h3><p className="mt-1 text-[11px] text-foreground-secondary">Revenue performance</p></div><span className="text-sm font-semibold tabular-nums">72%</span></div><div className="mt-4"><Progress value={72} label="Target completion" showValue={false} /></div><div className="mt-2 flex justify-between text-[10px] text-foreground-tertiary"><span>₹7.2L achieved</span><span>₹10L target</span></div></Card>
      <Card variant="subtle"><h3 className="text-xs font-semibold">Recent activity</h3><ul className="mt-3 space-y-3">{[["New order received","ORD-2048 · 10 min ago"],["Payment completed","₹12,600 · 32 min ago"],["New customer added","Ananya Das · 1 hr ago"]].map(([title,meta])=><li key={title} className="flex gap-2.5"><span className="mt-1.5 size-1.5 shrink-0 rounded-full bg-primary" /><div><p className="text-xs font-medium">{title}</p><p className="mt-0.5 text-[10px] text-foreground-secondary">{meta}</p></div></li>)}</ul></Card>
    </div>
  </div>;
}
