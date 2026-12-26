import { useMemo, useState } from "react";
import { ArrowRight, Search, X } from "lucide-react";
import { NavLink } from "react-router-dom";
import { templateGroups } from "../config/navigation";

const descriptions: Record<string, string> = {
  dashboard: "Application shell with metrics, navigation and activity.",
  portal: "A public-facing portal for discovery, selection and activity tracking.",
  records: "A searchable records workspace with list, detail and create/edit flows.",
  settings: "A complete account and workspace settings experience with focused sections.",
  login: "Sign in to an existing account with a clear recovery path.",
  register: "Create an account and capture the details needed to get started.",
  "otp-verification": "Verify identity with a one-time code sent to a trusted channel.",
  "forgot-password": "Request a secure password recovery link or code.",
  "reset-password": "Set a new password after identity verification.",
  "email-verification": "Confirm an email address after registration.",
  "mfa-challenge": "Complete a second-factor challenge during sign in.",
  "invite-acceptance": "Accept a workspace invitation and complete account setup.",
};

export function TemplatesIndexPage() {
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState("All");
  const total = templateGroups.reduce((sum, group) => sum + group.items.length, 0);
  const groups = useMemo(() => {
    const term = query.trim().toLowerCase();
    return templateGroups
      .filter((group) => category === "All" || group.label === category)
      .map((group) => ({ ...group, items: group.items.filter((item) => `${item.label} ${group.label} ${descriptions[item.id] ?? ""}`.toLowerCase().includes(term)) }))
      .filter((group) => group.items.length);
  }, [category, query]);
  const visible = groups.reduce((sum, group) => sum + group.items.length, 0);
  const categories = [{ label: "All", count: total }, ...templateGroups.map((group) => ({ label: group.label, count: group.items.length }))];

  return <article className="space-y-8">
    <header className="space-y-5">
      <div className="max-w-3xl">
        <p className="mb-2 text-xs font-medium text-foreground-tertiary">Library / Page experiences</p>
        <h1 className="text-3xl font-semibold tracking-tight sm:text-4xl">Templates</h1>
        <p className="mt-3 text-sm leading-6 text-foreground-secondary">Complete page-level starting points for common product journeys.</p>
      </div>
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
        <label className="relative block min-w-0 flex-1">
          <Search aria-hidden="true" className="pointer-events-none absolute left-4 top-1/2 size-[18px] -translate-y-1/2 text-foreground-tertiary" />
          <input type="search" value={query} onChange={(event) => setQuery(event.currentTarget.value)} placeholder="Search templates" aria-label="Search templates" className="h-11 w-full rounded-xl border border-border bg-surface pl-11 pr-11 text-sm outline-none placeholder:text-foreground-tertiary focus-visible:border-focus focus-visible:ring-2 focus-visible:ring-focus/20" />
          {query && <button type="button" onClick={() => setQuery("")} aria-label="Clear search" className="absolute right-3 top-1/2 flex size-7 -translate-y-1/2 items-center justify-center rounded-full text-foreground-tertiary hover:bg-surface-muted"><X size={15} /></button>}
        </label>
        <span className="shrink-0 text-xs tabular-nums text-foreground-tertiary" aria-live="polite">{visible} of {total}</span>
      </div>
      <nav aria-label="Filter templates by category" className="flex gap-2 overflow-x-auto pb-1">
        {categories.map((item) => <button key={item.label} type="button" aria-pressed={category === item.label} onClick={() => setCategory(item.label)} className={`inline-flex min-h-9 shrink-0 items-center gap-2 rounded-lg px-3 text-xs font-medium ${category === item.label ? "bg-secondary text-secondary-foreground" : "border border-border bg-surface text-foreground-secondary hover:bg-surface-muted"}`}>{item.label}<span className="tabular-nums opacity-70">{item.count}</span></button>)}
      </nav>
    </header>
    {groups.length ? groups.map((group) => <section key={group.label} className="space-y-3">
      <h2 className="text-base font-semibold">{group.label}</h2>
      <div className="overflow-hidden rounded-xl border border-border bg-surface">
        {group.items.map((item, index) => <NavLink key={item.id} to={`/templates/${item.id}`} className={`group flex min-h-[68px] items-center gap-4 px-4 py-3 transition-colors hover:bg-surface-muted/70 focus-visible:relative focus-visible:z-10 focus-visible:outline-2 focus-visible:outline-inset focus-visible:outline-focus sm:px-5 ${index ? "border-t border-border" : ""}`}>
          <span className="min-w-0 flex-1"><span className="block text-sm font-medium text-foreground">{item.label}</span><span className="mt-1 block text-xs leading-5 text-foreground-secondary">{descriptions[item.id]}</span></span>
          <ArrowRight aria-hidden="true" size={17} className="shrink-0 text-foreground-tertiary transition-transform group-hover:translate-x-0.5" />
        </NavLink>)}
      </div>
    </section>) : <div className="rounded-xl border border-border bg-surface px-6 py-14 text-center"><h2 className="text-sm font-semibold">No matching templates</h2><p className="mt-1 text-sm text-foreground-secondary">Try another search or category.</p><button type="button" onClick={() => { setQuery(""); setCategory("All"); }} className="mt-4 text-sm font-medium text-primary hover:underline">Clear filters</button></div>}
  </article>;
}
