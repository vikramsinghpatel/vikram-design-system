import { useMemo, useState } from "react";
import { ArrowRight, Search, X } from "lucide-react";
import { NavLink } from "react-router-dom";
import { componentGroups } from "../../config/navigation";

const groupDescriptions: Record<string, string> = {
  Actions: "Controls that trigger an action or expose a focused set of commands.",
  Forms: "Inputs and selection controls for collecting and editing information.",
  Feedback: "Status, validation and contextual messages that keep users informed.",
  "Data display": "Components for presenting people, records and structured information.",
  "Layout & navigation": "Structure, organise and move through product interfaces.",
  Overlays: "Focused surfaces for decisions and contextual workflows.",
  Loading: "Communicate waiting states and measurable task progress.",
};

export function ComponentOverviewPage() {
  const [query, setQuery] = useState("");
  const normalizedQuery = query.trim().toLowerCase();
  const filteredGroups = useMemo(
    () => componentGroups.map((group) => ({
      ...group,
      items: group.items.filter((item) => item.label.toLowerCase().includes(normalizedQuery)),
    })).filter((group) => group.items.length > 0),
    [normalizedQuery],
  );
  const totalCount = componentGroups.reduce((total, group) => total + group.items.length, 0);
  const visibleCount = filteredGroups.reduce((total, group) => total + group.items.length, 0);

  return (
    <article className="space-y-10">
      <header className="border-b border-border pb-7">
        <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-foreground-tertiary">Design system / Library</p>
        <div className="mt-3 flex flex-wrap items-end justify-between gap-4">
          <div>
            <h1 className="text-3xl font-semibold tracking-tight sm:text-4xl">Components</h1>
            <p className="mt-2 max-w-2xl text-sm leading-6 text-foreground-secondary">
              Explore the reusable interface building blocks. Open any component to see its live preview, usage guidance and implementation.
            </p>
          </div>
          <p className="text-xs tabular-nums text-foreground-tertiary">{totalCount} components</p>
        </div>
        <div className="mt-6 flex flex-wrap items-center gap-3">
          <label className="relative block min-w-[min(100%,20rem)] flex-1 sm:max-w-md">
            <Search aria-hidden="true" className="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-foreground-tertiary" />
            <input type="search" value={query} onChange={(event) => setQuery(event.currentTarget.value)} placeholder="Search components" aria-label="Search components" className="h-10 w-full rounded-lg border border-border bg-surface pl-9 pr-9 text-sm outline-none placeholder:text-foreground-tertiary focus-visible:border-focus focus-visible:ring-2 focus-visible:ring-focus/20" />
            {query && <button type="button" onClick={() => setQuery("")} aria-label="Clear search" className="absolute right-2 top-1/2 flex size-6 -translate-y-1/2 items-center justify-center rounded text-foreground-tertiary hover:bg-surface-muted hover:text-foreground"><X aria-hidden="true" size={14} /></button>}
          </label>
          <span className="text-xs text-foreground-tertiary" aria-live="polite">{visibleCount} of {totalCount} shown</span>
        </div>
        {!normalizedQuery && <nav aria-label="Component categories" className="mt-5 flex flex-wrap gap-2">
          {componentGroups.map((group) => <a key={group.label} href={`#category-${group.label.toLowerCase().replace(/[^a-z0-9]+/g, "-")}`} className="rounded-full border border-border px-3 py-1.5 text-xs text-foreground-secondary transition-colors hover:border-focus hover:text-foreground">{group.label}<span className="ml-1.5 tabular-nums text-foreground-tertiary">{group.items.length}</span></a>)}
        </nav>}
      </header>
      {filteredGroups.length > 0 ? filteredGroups.map((group) => {
        const sectionId = `category-${group.label.toLowerCase().replace(/[^a-z0-9]+/g, "-")}`;
        return <section key={group.label} id={sectionId} className="scroll-mt-28">
          <div className="mb-4 flex items-end justify-between gap-3 border-b border-border pb-3">
            <div><h2 className="text-base font-semibold">{group.label}</h2><p className="mt-1 text-xs leading-5 text-foreground-secondary">{groupDescriptions[group.label] ?? "Reusable interface components."}</p></div>
            <span className="text-xs tabular-nums text-foreground-tertiary">{group.items.length}</span>
          </div>
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 xl:grid-cols-3">
            {group.items.map((item) => <NavLink key={item.id} to={`/components/${item.id}`} className="group flex min-h-[92px] items-center justify-between gap-4 rounded-lg border border-border bg-surface px-4 py-4 transition-colors hover:border-focus/50 hover:bg-surface-muted/40 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus">
              <span className="min-w-0"><span className="block text-sm font-medium text-foreground">{item.label}</span><span className="mt-1 block text-[11px] text-foreground-tertiary">{group.label}</span></span>
              <ArrowRight aria-hidden="true" size={16} className="shrink-0 text-foreground-tertiary transition-transform group-hover:translate-x-0.5 group-hover:text-foreground" />
            </NavLink>)}
          </div>
        </section>;
      }) : <div className="rounded-lg border border-dashed border-border px-6 py-14 text-center"><h2 className="text-sm font-semibold">No components found</h2><p className="mt-1 text-xs text-foreground-secondary">Try another search term or clear the search.</p><button type="button" onClick={() => setQuery("")} className="mt-4 text-xs font-medium text-primary hover:underline">Clear search</button></div>}
    </article>
  );
}
