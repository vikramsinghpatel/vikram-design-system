import { Link } from "react-router-dom";
import { ArrowRight, Blocks, Layers3, PanelsTopLeft, Sparkles } from "lucide-react";
import { componentGroups, patternItems, templateGroups } from "../config/navigation";

export function OverviewPage() {
  const stats = [
    { label: "Components", value: componentGroups.reduce((total, group) => total + group.items.length, 0).toString(), icon: Blocks },
    { label: "Patterns", value: patternItems.length.toString(), icon: Layers3 },
    { label: "Page templates", value: templateGroups.reduce((total, group) => total + group.items.length, 0).toString(), icon: PanelsTopLeft },
  ];
  const destinations = [
    { eyebrow: "01 · FOUNDATIONS", title: "Start with a shared language.", body: "Brand, colour, typography, layout, motion and interaction rules that keep every product coherent.", to: "/foundations", link: "Explore foundations" },
    { eyebrow: "02 · COMPONENTS", title: "Build with considered details.", body: "Accessible controls and interface building blocks, with live examples and copy-ready code.", to: "/components/button", link: "Browse components" },
    { eyebrow: "03 · PRODUCT EXPERIENCES", title: "Compose complete workflows.", body: "Reusable patterns and page templates for the moments that make a product useful.", to: "/patterns/searchable-directory", link: "Explore patterns" },
  ];
  return <div className="space-y-12">
    <section className="relative overflow-hidden rounded-[2rem] bg-[#f8fafd] px-6 py-12 text-[#202124] sm:px-10 sm:py-16 lg:px-14">
      <div className="relative z-10 max-w-2xl"><div className="inline-flex items-center gap-2 rounded-full border border-[#dadce0] bg-white/80 px-3 py-1.5 text-xs font-medium text-[#3c4043]"><Sparkles className="size-3.5 text-[#1a73e8]" /> A shared foundation for every product</div><h1 className="mt-6 text-4xl font-medium leading-[1.08] tracking-[-0.045em] sm:text-6xl">One system.<br/><span className="text-[#1a73e8]">Every experience.</span></h1><p className="mt-5 max-w-xl text-base leading-7 text-[#5f6368]">A thoughtful design language for building clear, connected and accessible digital products—from the first interaction to the complete workflow.</p><div className="mt-8 flex flex-wrap gap-3"><Link to="/components" className="inline-flex items-center gap-2 rounded-full bg-[#1a73e8] px-5 py-3 text-sm font-medium text-white transition-colors hover:bg-[#1765cc]">Explore the system <ArrowRight className="size-4" /></Link><Link to="/foundations" className="inline-flex items-center rounded-full border border-[#dadce0] bg-white px-5 py-3 text-sm font-medium text-[#3c4043] hover:bg-[#f1f3f4]">See the foundations</Link></div></div>
      <div aria-hidden="true" className="pointer-events-none absolute -right-24 -top-24 hidden size-[30rem] rounded-full border-[5rem] border-[#e8f0fe] lg:block" /><div aria-hidden="true" className="pointer-events-none absolute right-24 top-20 hidden size-40 rounded-[2.5rem] bg-[#d3e3fd] rotate-12 lg:block" /><div aria-hidden="true" className="pointer-events-none absolute bottom-10 right-24 hidden size-24 rounded-full bg-[#ceead6] lg:block" />
    </section>
    <section className="grid gap-3 sm:grid-cols-3">{stats.map(({label,value,icon:Icon})=><div key={label} className="flex items-center gap-4 rounded-2xl border border-border bg-surface p-5"><span className="flex size-11 items-center justify-center rounded-xl bg-secondary text-secondary-foreground"><Icon className="size-5" /></span><div><p className="text-2xl font-medium tabular-nums">{value}</p><p className="mt-1 text-sm text-foreground-secondary">{label}</p></div></div>)}</section>
    <section><div className="max-w-2xl"><p className="text-xs font-semibold uppercase tracking-[0.14em] text-primary">A connected system</p><h2 className="mt-3 text-3xl font-medium tracking-tight sm:text-4xl">From shared foundations to real product experiences.</h2><p className="mt-3 text-sm leading-6 text-foreground-secondary">Each layer has a clear job. Together, they make quality easier to repeat and products easier to understand.</p></div><div className="mt-7 grid gap-3 lg:grid-cols-3">{destinations.map((item)=><Link key={item.eyebrow} to={item.to} className="group rounded-2xl border border-border bg-surface p-6 transition-colors hover:bg-surface-muted"><p className="text-xs font-semibold tracking-[0.12em] text-foreground-tertiary">{item.eyebrow}</p><h3 className="mt-5 text-xl font-medium tracking-tight">{item.title}</h3><p className="mt-3 min-h-16 text-sm leading-6 text-foreground-secondary">{item.body}</p><span className="mt-5 inline-flex items-center gap-2 text-sm font-medium text-primary">{item.link}<ArrowRight className="size-4 transition-transform group-hover:translate-x-1" /></span></Link>)}</div></section>
  </div>;
}
