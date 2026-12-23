import { useState } from "react";
import { NavLink, Outlet, useLocation } from "react-router-dom";
import { useTheme, type Appearance } from "../providers/ThemeProvider";
import { primaryNavigation, componentGroups } from "../config/navigation";

function Icon({ name, className = "" }: { name: string; className?: string }) {
  return <span aria-hidden="true" className={`material-symbols-rounded ${className}`}>{name}</span>;
}

export function DocumentationLayout() {
  const { appearance, setAppearance, brand, setBrand } = useTheme();
  const location = useLocation();
  const [query, setQuery] = useState("");
  const [mobileOpen, setMobileOpen] = useState(false);
  const activeMain = primaryNavigation.find((item) => item.key === (location.pathname.split("/")[1] || "overview")) ?? primaryNavigation[0];
  const isComponents = location.pathname.startsWith("/components");
  const filteredGroups = componentGroups.map((group) => ({ ...group, items: group.items.filter((item) => item.label.toLowerCase().includes(query.toLowerCase())) })).filter((group) => group.items.length);

  return <div className="min-h-screen bg-background text-foreground">
    <header className="sticky top-0 z-40 border-b border-border bg-surface/95 backdrop-blur-xl">
      <div className="flex h-[62px] items-center gap-5 px-4 lg:px-7">
        <NavLink to="/" className="flex shrink-0 items-center gap-2.5"><span className="flex size-8 items-center justify-center rounded-lg bg-primary text-on-primary"><Icon name="deployed_code" className="text-lg" /></span><span className="hidden text-sm font-semibold tracking-tight sm:block">Vikram Design System</span><span className="rounded border border-border px-1.5 py-0.5 text-[9px] text-foreground-tertiary">0.1</span></NavLink>
        <nav aria-label="Primary navigation" className="ml-2 hidden min-w-0 flex-1 items-center gap-1 overflow-x-auto xl:flex">
          {primaryNavigation.map((item) => <NavLink key={item.key} to={item.to} end={item.to === "/"} className={({ isActive }) => `whitespace-nowrap rounded-md px-3 py-2 text-xs font-medium transition-colors ${isActive || (item.key === "components" && isComponents) ? "bg-surface-muted text-foreground" : "text-foreground-secondary hover:bg-surface-muted hover:text-foreground"}`}>{item.label}</NavLink>)}
        </nav>
        <div className="ml-auto flex shrink-0 items-center gap-2">
          <label className="sr-only" htmlFor="brand-select">Preview product brand</label>
          <select id="brand-select" value={brand} onChange={(event) => setBrand(event.target.value)} className="h-8 max-w-[112px] rounded-md border border-border bg-background px-2 text-[11px]"><option value="default">Default brand</option><option value="ocean">Ocean</option><option value="forest">Forest</option></select>
          <div className="flex h-8 items-center gap-0.5 rounded-md border border-border bg-background p-0.5">{(["light", "dark", "system"] as Appearance[]).map((mode) => <button key={mode} aria-label={`${mode} appearance`} aria-pressed={appearance === mode} onClick={() => setAppearance(mode)} className={`flex size-7 items-center justify-center rounded text-foreground-secondary hover:text-foreground ${appearance === mode ? "bg-surface-muted text-foreground" : ""}`}><Icon name={mode === "light" ? "light_mode" : mode === "dark" ? "dark_mode" : "desktop_windows"} className="text-base" /></button>)}</div>
          <button className="rounded-md border border-border p-2 xl:hidden" onClick={() => setMobileOpen((value) => !value)} aria-label="Toggle navigation"><Icon name="menu" /></button>
        </div>
      </div>
      <nav aria-label="Mobile primary navigation" className={`flex gap-1 overflow-x-auto border-t border-border px-3 py-2 md:hidden ${mobileOpen ? "" : "hidden"}`}>{primaryNavigation.map((item) => <NavLink key={item.key} to={item.to} onClick={() => setMobileOpen(false)} className={({ isActive }) => `whitespace-nowrap rounded-md px-3 py-2 text-xs ${isActive || (item.key === "components" && isComponents) ? "bg-surface-muted font-semibold" : "text-foreground-secondary"}`}>{item.label}</NavLink>)}</nav>
    </header>
    <div className="mx-auto flex min-h-[calc(100vh-62px)] max-w-[1680px]">
      <aside className="hidden w-[260px] shrink-0 border-r border-border bg-surface/50 lg:block"><div className="sticky top-[62px] flex max-h-[calc(100vh-62px)] flex-col">
        <div className="border-b border-border px-5 py-4"><p className="text-[10px] font-semibold uppercase tracking-[0.14em] text-foreground-tertiary">{isComponents ? "Component library" : activeMain.label}</p><p className="mt-1 text-xs text-foreground-secondary">{isComponents ? "Browse by category" : "Explore this section"}</p></div>
        {isComponents ? <><div className="px-3 py-3"><div className="relative"><Icon name="search" className="absolute left-2.5 top-2 text-sm text-foreground-tertiary" /><input value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Find a component…" aria-label="Find a component" className="h-8 w-full rounded-md border border-border bg-background pl-8 pr-2 text-xs outline-none focus-visible:ring-2 focus-visible:ring-focus" /></div></div>
          <nav aria-label="Component navigation" className="flex-1 overflow-y-auto px-3 pb-6">{filteredGroups.map((group) => <div key={group.label} className="mb-5"><p className="px-2 pb-2 text-[10px] font-semibold uppercase tracking-wider text-foreground-tertiary">{group.label}</p><div className="space-y-0.5">{group.items.map((item) => <NavLink key={item.id} to={`/components/${item.id}`} className={({ isActive }) => `block rounded-md px-2.5 py-2 text-xs transition-colors ${isActive ? "bg-primary/10 font-semibold text-foreground" : "text-foreground-secondary hover:bg-surface-muted hover:text-foreground"}`}>{item.label}</NavLink>)}</div></div>)}{!filteredGroups.length && <p className="px-2 py-5 text-xs text-foreground-tertiary">No components found.</p>}</nav>
        </> : <nav aria-label={`${activeMain.label} navigation`} className="flex-1 px-3 py-4"><NavLink to={activeMain.to} end className="block rounded-md bg-primary/10 px-3 py-2.5 text-xs font-medium text-foreground">{activeMain.label} overview</NavLink><p className="mt-5 px-3 text-[11px] leading-5 text-foreground-tertiary">Section navigation and reference material.</p></nav>}
        <div className="border-t border-border px-5 py-3 text-[10px] text-foreground-tertiary">Shared foundation · v0.1.0</div>
      </div></aside>
      <main id="main-content" className="min-w-0 flex-1 px-4 py-7 sm:px-7 lg:px-10"><div className="mx-auto max-w-[1200px]"><Outlet /></div></main>
    </div>
  </div>;
}
