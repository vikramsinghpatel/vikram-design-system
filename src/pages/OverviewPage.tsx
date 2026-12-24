import { ArrowRight, Blocks, Layers3, PanelsTopLeft, SquareStack } from "lucide-react";
import { Link } from "react-router-dom";
import { componentGroups, patternItems, templateGroups, marketingSectionGroups } from "../config/navigation";

export function OverviewPage() {
  const libraries = [
    {
      title: "Components",
      description: "Accessible interface building blocks with live examples and copy-ready source.",
      count: componentGroups.reduce((sum, group) => sum + group.items.length, 0),
      unit: "components",
      to: "/components",
      Icon: Blocks,
    },
    {
      title: "Patterns",
      description: "Reusable product workflows with a defined purpose and responsibility.",
      count: patternItems.length,
      unit: "patterns",
      to: "/patterns",
      Icon: Layers3,
    },
    {
      title: "Templates",
      description: "Complete page experiences for common product journeys.",
      count: templateGroups.reduce((sum, group) => sum + group.items.length, 0),
      unit: "templates",
      to: "/templates",
      Icon: PanelsTopLeft,
    },
    {
      title: "Marketing sections",
      description: "Composable content blocks for product and marketing websites.",
      count: marketingSectionGroups.reduce((sum, group) => sum + group.items.length, 0),
      unit: "sections",
      to: "/sections",
      Icon: SquareStack,
    },
  ];

  return (
    <div className="space-y-10">
      <header className="max-w-3xl space-y-4 py-3 sm:py-8">
        <p className="text-xs font-semibold uppercase tracking-[0.14em] text-primary">Vikram Design System</p>
        <h1 className="text-4xl font-medium leading-[1.08] tracking-tight sm:text-5xl">Build clear, consistent product experiences.</h1>
        <p className="max-w-2xl text-base leading-7 text-foreground-secondary">
          A practical React UI system: shared foundations, accessible components and reusable product workflows. Explore, test and copy only what your product needs.
        </p>
        <div className="flex flex-wrap gap-3 pt-1">
          <Link to="/components" className="inline-flex min-h-10 items-center gap-2 rounded-full bg-primary px-5 text-sm font-medium text-on-primary transition-colors hover:bg-primary-hover focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus">
            Browse components <ArrowRight aria-hidden="true" size={16} />
          </Link>
          <Link to="/foundations" className="inline-flex min-h-10 items-center rounded-full border border-border bg-surface px-5 text-sm font-medium text-foreground transition-colors hover:bg-surface-muted focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus">
            Explore foundations
          </Link>
        </div>
      </header>

      <section aria-labelledby="libraries-heading" className="space-y-4">
        <div className="flex items-end justify-between gap-3">
          <div>
            <h2 id="libraries-heading" className="text-xl font-semibold tracking-tight">Explore the libraries</h2>
            <p className="mt-1 text-sm text-foreground-secondary">Choose the level of interface you need.</p>
          </div>
        </div>
        <div className="grid gap-3 sm:grid-cols-2">
          {libraries.map(({ title, description, count, unit, to, Icon }) => (
            <Link key={title} to={to} className="group flex min-h-36 gap-4 rounded-2xl border border-border bg-surface p-5 transition-colors hover:bg-surface-muted focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus">
              <span className="flex size-10 shrink-0 items-center justify-center rounded-xl bg-secondary text-secondary-foreground">
                <Icon aria-hidden="true" className="size-5" />
              </span>
              <span className="min-w-0 flex-1">
                <span className="flex flex-wrap items-center gap-x-2 gap-y-1">
                  <span className="text-base font-semibold text-foreground">{title}</span>
                  <span className="text-xs tabular-nums text-foreground-tertiary">{count} {unit}</span>
                </span>
                <span className="mt-2 block text-sm leading-6 text-foreground-secondary">{description}</span>
                <span className="mt-3 inline-flex items-center gap-1.5 text-sm font-medium text-primary">Explore <ArrowRight aria-hidden="true" size={15} className="transition-transform group-hover:translate-x-0.5" /></span>
              </span>
            </Link>
          ))}
        </div>
      </section>

      <section aria-labelledby="resources-heading" className="border-t border-border pt-6">
        <h2 id="resources-heading" className="text-sm font-semibold">System resources</h2>
        <div className="mt-3 flex flex-wrap gap-x-6 gap-y-3">
          {[
            ["Branding", "/branding"],
            ["Foundations", "/foundations"],
            ["Design tokens", "/tokens"],
            ["Guidelines", "/guidelines"],
            ["Developer resources", "/developers"],
          ].map(([label, to]) => (
            <Link key={to} to={to} className="text-sm text-foreground-secondary underline-offset-4 hover:text-foreground hover:underline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-focus">{label}</Link>
          ))}
        </div>
      </section>
    </div>
  );
}
