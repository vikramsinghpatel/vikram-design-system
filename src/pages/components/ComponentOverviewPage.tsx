import { useMemo, useState } from "react";
import { ArrowRight, Search, X } from "lucide-react";
import { NavLink } from "react-router-dom";
import { componentGroups } from "../../config/navigation";
import { componentDocs } from "./ComponentLibraryPage";

const groupDescriptions: Record<string, string> = {
  Actions: "Trigger actions and expose focused commands.",
  Forms: "Collect, select and edit information.",
  Feedback: "Communicate status, validation and system responses.",
  "Data display": "Present people, records and structured information.",
  "Layout & navigation": "Organise content and move through an interface.",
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
      <header className="space-y-6 border-b border-border pb-7">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.14em] text-foreground-tertiary">Design system / Library</p>
          <div className="mt-3 flex flex-wrap items-end justify-between gap-4">
            <div>
              <h1 className="text-3xl font-semibold tracking-tight sm:text-4xl">Components</h1>
              <p className="mt-2 max-w-2xl text-sm leading-6 text-foreground-secondary">
                Browse reusable building blocks by task, explore live examples and copy production-ready implementation.
              </p>
            </div>
            <p className="text-xs tabular-nums text-foreground-tertiary">{totalCount} components</p>
          </div>
        </div>
        <div className="flex flex-wrap items-center gap-3">
          <label className="relative block min-w-[min(100%,20rem)] flex-1 sm:max-w-lg">
            <Search aria-hidden="true" className="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-foreground-tertiary" />
            <input type="search" value={query} onChange={(event) => setQuery(event.currentTarget.value)} placeholder="Search by component or what it does" aria-label="Search components" className="h-11 w-full rounded-full border border-border bg-surface pl-10 pr-10 text-sm outline-none transition-colors placeholder:text-foreground-tertiary hover:bg-surface-muted/40 focus-visible:border-focus focus-visible:ring-2 focus-visible:ring-focus/20" />
            {query && <button type="button" onClick={() => setQuery("")} aria-label="Clear search" className="absolute right-3 top-1/2 flex size-6 -translate-y-1/2 items-center justify-center rounded-full text-foreground-tertiary hover:bg-surface-muted hover:text-foreground"><X aria-hidden="true" size={14} /></button>}
          </label>
          <span className="text-xs tabular-nums text-foreground-tertiary" aria-live="polite">{visibleCount} of {totalCount} shown</span>
        </div>
        <nav aria-label="Filter components by category" className="-mb-1 flex gap-2 overflow-x-auto pb-1">
          {categories.map((category) => {
            const selected = activeCategory === category.label;
            return <button key={category.label} type="button" aria-pressed={selected} onClick={() => setActiveCategory(category.label)} className={`inline-flex shrink-0 items-center gap-2 rounded-full px-4 py-2 text-xs font-medium transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus ${selected ? "bg-primary text-on-primary shadow-sm" : "border border-border bg-surface text-foreground-secondary hover:bg-surface-muted hover:text-foreground"}`}>
              {category.label}<span className={`tabular-nums ${selected ? "text-on-primary/80" : "text-foreground-tertiary"}`}>{category.count}</span>
            </button>;
          })}
        </nav>
      </header>
      {filteredGroups.length > 0 ? filteredGroups.map((group) => (
        <section key={group.label} className="space-y-4">
          <div className="flex items-end justify-between gap-3">
            <div><h2 className="text-base font-semibold">{group.label}</h2><p className="mt-1 text-xs leading-5 text-foreground-secondary">{groupDescriptions[group.label] ?? "Reusable interface components."}</p></div>
            <span className="text-xs tabular-nums text-foreground-tertiary">{group.items.length}</span>
          </div>
          <div className="grid grid-cols-1 gap-3 md:grid-cols-2">
            {group.items.map((item) => (
              <NavLink key={item.id} to={`/components/${item.id}`} className="group flex min-h-[116px] items-center justify-between gap-4 rounded-2xl border border-border bg-surface p-5 transition-all hover:border-focus/50 hover:bg-surface-muted/40 hover:shadow-sm focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus">
                <span className="min-w-0"><span className="block text-sm font-semibold text-foreground">{item.label}</span><span className="mt-1.5 block max-w-xl text-xs leading-5 text-foreground-secondary">{componentDocs[item.id]?.description ?? "A reusable interface building block."}</span></span>
                <ArrowRight aria-hidden="true" size={17} className="shrink-0 text-foreground-tertiary transition-transform group-hover:translate-x-0.5 group-hover:text-primary" />
              </NavLink>
            ))}
          </div>
        </section>
      )) : (
        <div className="rounded-2xl border border-dashed border-border px-6 py-14 text-center">
          <h2 className="text-sm font-semibold">No components found</h2><p className="mt-1 text-xs text-foreground-secondary">Try a different search or category.</p>
          <button type="button" onClick={() => { setQuery(""); setActiveCategory("All"); }} className="mt-4 text-xs font-medium text-primary hover:underline">Clear filters</button>
        </div>
      )}
    </article>
  );
}
