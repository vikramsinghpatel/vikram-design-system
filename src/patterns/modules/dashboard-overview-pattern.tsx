import { Card, Progress } from "../../components/ui";

const metrics = [["Total revenue","₹8,42,500","+12.8%","payments"],["Orders","1,284","+8.2%","shopping_bag"],["Active customers","846","+5.4%","groups"],["Conversion rate","4.82%","+0.6%","trending_up"]];

export function DashboardOverviewPattern() {
  return <div>
    <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-4">
      {metrics.map(([label,value,change,icon]) => <Card key={label} padding="sm"><div className="flex items-center justify-between text-[11px] text-foreground-secondary"><span>{label}</span><span aria-hidden="true" className="material-symbols-rounded text-base">{icon}</span></div><p className="mt-3 text-xl font-semibold tracking-tight tabular-nums">{value}</p><p className="mt-1 text-[11px] text-success">{change} <span className="text-foreground-tertiary">vs last month</span></p></Card>)}
    </div>
    <div className="mt-4 grid gap-4 lg:grid-cols-[1.2fr_1fr]">
      <Card variant="subtle"><div className="flex items-center justify-between"><div><h3 className="text-xs font-semibold">Monthly target</h3><p className="mt-1 text-[11px] text-foreground-secondary">Revenue performance</p></div><span className="text-sm font-semibold tabular-nums">72%</span></div><div className="mt-4"><Progress value={72} label="Target completion" showValue={false} /></div><div className="mt-2 flex justify-between text-[10px] text-foreground-tertiary"><span>₹7.2L achieved</span><span>₹10L target</span></div></Card>
      <Card variant="subtle"><h3 className="text-xs font-semibold">Recent activity</h3><ul className="mt-3 space-y-3">{[["New order received","ORD-2048 · 10 min ago"],["Payment completed","₹12,600 · 32 min ago"],["New customer added","Ananya Das · 1 hr ago"]].map(([title,meta])=><li key={title} className="flex gap-2.5"><span className="mt-1.5 size-1.5 shrink-0 rounded-full bg-primary" /><div><p className="text-xs font-medium">{title}</p><p className="mt-0.5 text-[10px] text-foreground-secondary">{meta}</p></div></li>)}</ul></Card>
    </div>
  </div>;
}
