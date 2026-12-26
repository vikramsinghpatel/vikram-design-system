import { useMemo, useState } from "react";
import { ArrowRight, Search, X } from "lucide-react";
import { NavLink } from "react-router-dom";
import { componentGroups } from "../../config/navigation";
import { componentDocs } from "./componentDocs";

const groupDescriptions: Record<string, string> = {
  Actions: "Trigger actions and expose focused commands.",
  Forms: "Collect, select and edit information.",
  Feedback: "Communicate status, validation and system responses.",
  "Data display": "Present people, records and structured information.",
  Navigation: "Move between related views and navigate structured content.",
  Surfaces: "Present related content with clear visual boundaries.",
  Overlays: "Present focused decisions and contextual workflows.",
  Loading: "Communicate waiting states and task progress.",
};

export function ComponentOverviewPage() {
  const [query, setQuery] = useState("");
  const [activeCategory, setActiveCategory] = useState("All");
  const normalizedQuery = query.trim().toLowerCase();
  const totalCount = componentGroups.reduce((total, group) => total + group.items.length, 0);
  const filteredGroups = useMemo(
    () => componentGroups
      .filter((group) => activeCategory === "All" || group.label === activeCategory)
      .map((group) => ({
        ...group,
        items: group.items.filter((item) => {
          const description = componentDocs[item.id]?.description ?? "";
          return `${item.label} ${description} ${group.label}`.toLowerCase().includes(normalizedQuery);
        }),
      }))
      .filter((group) => group.items.length > 0),
    [activeCategory, normalizedQuery],
  );
  const visibleCount = filteredGroups.reduce((total, group) => total + group.items.length, 0);
  const categories = [{ label: "All", count: totalCount }, ...componentGroups.map((group) => ({ label: group.label, count: group.items.length }))];

  return (
    <article className="space-y-8">
      <header className="space-y-6">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div className="max-w-3xl">
            <p className="mb-3 text-xs font-medium text-foreground-tertiary">Library <span aria-hidden="true">/</span> Components</p>
            <h1 className="text-3xl font-semibold tracking-tight sm:text-4xl">Components</h1>
            <p className="mt-3 text-sm leading-6 text-foreground-secondary">
              Explore the building blocks behind your interface. Try live examples, understand usage and take the implementation into your project.
            </p>
          </div>
          <div className="flex items-baseline gap-2 rounded-xl bg-surface-muted px-4 py-3">
            <span className="text-2xl font-semibold tabular-nums tracking-tight">{totalCount}</span>
            <span className="text-xs text-foreground-secondary">components</span>
          </div>
        </div>

        <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
          <label className="relative block min-w-0 flex-1">
            <Search aria-hidden="true" className="pointer-events-none absolute left-4 top-1/2 size-[18px] -translate-y-1/2 text-foreground-tertiary" />
            <input
              type="search"
              value={query}
              onChange={(event) => setQuery(event.currentTarget.value)}
              placeholder="Search components by name or purpose"
              aria-label="Search components by name or purpose"
              className="h-12 w-full rounded-xl border border-border bg-surface pl-11 pr-11 text-sm outline-none transition-colors placeholder:text-foreground-tertiary hover:border-foreground-tertiary focus-visible:border-focus focus-visible:ring-2 focus-visible:ring-focus/20"
            />
            {query && (
              <button type="button" onClick={() => setQuery("")} aria-label="Clear search" className="absolute right-3 top-1/2 flex size-7 -translate-y-1/2 items-center justify-center rounded-full text-foreground-tertiary hover:bg-surface-muted hover:text-foreground focus-visible:outline-2 focus-visible:outline-focus">
                <X aria-hidden="true" size={15} />
              </button>
            )}
          </label>
          <span className="shrink-0 text-xs tabular-nums text-foreground-tertiary" aria-live="polite">{visibleCount} of {totalCount} shown</span>
        </div>

        <nav aria-label="Filter components by category" className="flex gap-2 overflow-x-auto pb-1">
          {categories.map((category) => {
            const selected = activeCategory === category.label;
            return (
              <button
                key={category.label}
                type="button"
                aria-pressed={selected}
                onClick={() => setActiveCategory(category.label)}
                className={`inline-flex min-h-9 shrink-0 items-center gap-2 rounded-lg px-3 text-xs font-medium transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus ${selected ? "bg-secondary text-secondary-foreground" : "border border-border bg-surface text-foreground-secondary hover:bg-surface-muted hover:text-foreground"}`}
              >
                {category.label}
                <span className={`tabular-nums ${selected ? "text-secondary-foreground/70" : "text-foreground-tertiary"}`}>{category.count}</span>
              </button>
            );
          })}
        </nav>
      </header>

      {filteredGroups.length > 0 ? filteredGroups.map((group) => (
        <section key={group.label} className="space-y-3">
          <div className="flex items-end justify-between gap-3">
            <div>
              <h2 className="text-base font-semibold">{group.label}</h2>
              <p className="mt-1 text-xs leading-5 text-foreground-secondary">{groupDescriptions[group.label] ?? "Reusable interface components."}</p>
            </div>
            <span className="text-xs tabular-nums text-foreground-tertiary">{group.items.length}</span>
          </div>
          <div className="overflow-hidden rounded-xl border border-border bg-surface">
            {group.items.map((item, index) => (
              <NavLink
                key={item.id}
                to={`/components/${item.id}`}
                className={`group flex min-h-[76px] items-center gap-4 px-4 py-3 transition-colors hover:bg-surface-muted/70 focus-visible:relative focus-visible:z-10 focus-visible:outline-2 focus-visible:outline-inset focus-visible:outline-focus sm:px-5 ${index > 0 ? "border-t border-border" : ""}`}
              >
                <span className="flex size-9 shrink-0 items-center justify-center rounded-lg bg-surface-muted text-xs font-semibold text-foreground-secondary">{item.label.slice(0, 1)}</span>
                <span className="min-w-0 flex-1">
                  <span className="block text-sm font-medium text-foreground">{item.label}</span>
                  <span className="mt-1 block text-xs leading-5 text-foreground-secondary">{componentDocs[item.id]?.description ?? "A reusable interface building block."}</span>
                </span>
                <span className="hidden shrink-0 text-xs text-foreground-tertiary sm:block">{componentDocs[item.id]?.since ? `v${componentDocs[item.id].since}` : ""}</span>
                <ArrowRight aria-hidden="true" size={17} className="shrink-0 text-foreground-tertiary transition-transform group-hover:translate-x-0.5 group-hover:text-foreground" />
              </NavLink>
            ))}
          </div>
        </section>
      )) : (
        <div className="rounded-xl border border-border bg-surface px-6 py-14 text-center">
          <h2 className="text-sm font-semibold">No components found</h2>
          <p className="mt-1 text-sm text-foreground-secondary">Try another name or category.</p>
          <button type="button" onClick={() => { setQuery(""); setActiveCategory("All"); }} className="mt-4 text-sm font-medium text-primary hover:underline">Clear filters</button>
        </div>
      )}
    </article>
  );
}
