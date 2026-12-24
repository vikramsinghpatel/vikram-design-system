import { Link } from "react-router-dom";
import { Card } from "../components/ui";
import { componentGroups, patternItems, templateGroups } from "../config/navigation";

export function OverviewPage() {
  const stats = [
    { label: "Components", value: componentGroups.reduce((total, group) => total + group.items.length, 0).toString() },
    { label: "Patterns", value: patternItems.length.toString() },
    { label: "Page templates", value: templateGroups.reduce((total, group) => total + group.items.length, 0).toString() },
    { label: "Appearance modes", value: "3" },
    { label: "Technology", value: "React + TS" },
    { label: "Token system", value: "Semantic" },
  ];

  return <div className="space-y-8"><div className="border-b border-border pb-8"><p className="mb-3 text-xs font-medium text-foreground-secondary">SHARED FOUNDATION · V0.1.0</p><h1 className="max-w-3xl text-4xl font-semibold tracking-tight">One system. Every product.</h1><p className="mt-4 max-w-2xl text-sm leading-6 text-foreground-secondary">A reusable foundation for product identity, design tokens, accessible components and repeatable interface patterns.</p><div className="mt-6 flex flex-wrap gap-3"><Link to="/components/button" className="rounded-md bg-primary px-4 py-2.5 text-xs font-semibold text-on-primary">Explore components</Link><Link to="/foundations" className="rounded-md border border-border px-4 py-2.5 text-xs font-semibold">Explore foundations</Link></div></div><div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-4">{stats.map((stat) => <Card key={stat.label} padding="sm"><p className="text-xs text-foreground-secondary">{stat.label}</p><p className="mt-3 text-2xl font-semibold">{stat.value}</p></Card>)}</div><section><h2 className="text-lg font-semibold">A system, not a collection of screens</h2><p className="mt-2 max-w-3xl text-sm leading-6 text-foreground-secondary">Foundations define the rules. Components turn those rules into reliable building blocks. Patterns combine components into repeatable product experiences. Each layer is documented and maintained independently.</p><div className="mt-5 grid gap-3 md:grid-cols-3">{[{title:"Foundations",body:"Brand identity, color, type, spacing, iconography and motion.",to:"/foundations"},{title:"Components",body:"Reusable, accessible UI with examples, editable code and output.",to:"/components/button"},{title:"Patterns",body:"Composed workflows for common product experiences.",to:"/patterns"}].map((item) => <Link key={item.title} to={item.to} className="rounded-xl border border-border bg-surface p-5 hover:bg-surface-muted"><h3 className="text-sm font-semibold">{item.title}</h3><p className="mt-2 text-xs leading-5 text-foreground-secondary">{item.body}</p><span className="mt-4 inline-block text-xs font-medium">Explore <span aria-hidden="true">→</span></span></Link>)}</div></section></div>;
}