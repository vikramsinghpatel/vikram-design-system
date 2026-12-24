import { useEffect, useRef, useState } from "react";
import { NavLink, Outlet, useLocation, useNavigate } from "react-router-dom";
import { useTheme, type Appearance } from "../providers/ThemeProvider";
import { primaryNavigation, documentationNavigation, componentGroups, patternGroups, templateGroups } from "../config/navigation";
import { Select } from "../components/ui/forms/FormControls";

function Icon({ name, className = "" }: { name: string; className?: string }) {
  return <span aria-hidden="true" className={`material-symbols-rounded ${className}`}>{name}</span>;
}

const sectionDescriptions: Record<string, string> = {
  "get-started": "Start here and explore the design system",
  branding: "Brand identity and product themes",
  foundations: "Visual foundations and design rules",
  tokens: "Semantic design decisions",
  components: "Reusable interface building blocks",
  patterns: "Composed product experiences",
  guidelines: "Quality and accessibility standards",
  developers: "Implementation and adoption",
  templates: "Ready-to-use page layouts",
};

export function DocumentationLayout() {
  const { appearance, setAppearance, brand, setBrand } = useTheme();
  const location = useLocation();
  const navigate = useNavigate();
  const [query, setQuery] = useState("");
  const [globalSearch, setGlobalSearch] = useState("");
  const [shortcut, setShortcut] = useState("⌘ K");
  const searchInputRef = useRef<HTMLInputElement>(null);
  const [mobileOpen, setMobileOpen] = useState(false);
  const activeMain = [...primaryNavigation, ...documentationNavigation].find((item) => item.key === (location.pathname.split("/")[1] || "get-started")) ?? primaryNavigation[0];
  const headerNavigation = primaryNavigation;
  const isComponents = location.pathname.startsWith("/components");
  const isPatterns = location.pathname.startsWith("/patterns");
  const isTemplates = location.pathname.startsWith("/templates");
  const showOnThisPage = isComponents && location.pathname !== "/components";
  const detailPath = location.pathname.split("/")[2];
  const activeGroup = isPatterns ? patternGroups.find((group) => group.items.some((item) => item.id === detailPath)) : isTemplates ? templateGroups.find((group) => group.items.some((item) => item.id === detailPath)) : undefined;
  const showRightRail = showOnThisPage || (!!detailPath && !!activeGroup);
  const filteredGroups = componentGroups.map((group) => ({ ...group, items: group.items.filter((item) => item.label.toLowerCase().includes(query.toLowerCase())) })).filter((group) => group.items.length);
  const searchItems = [
    ...documentationNavigation.map((item) => ({ label: item.label, group: "Get started", to: item.to })),
    ...componentGroups.flatMap((group) => group.items.map((item) => ({ label: item.label, group: "Components · " + group.label, to: "/components/" + item.id }))),
    ...patternGroups.flatMap((group) => group.items.map((item) => ({ label: item.label, group: "Patterns · " + group.label, to: "/patterns/" + item.id }))),
    ...templateGroups.flatMap((group) => group.items.map((item) => ({ label: item.label, group: "Templates · " + group.label, to: "/templates/" + item.id }))),
  ];
  useEffect(() => {
    const isMac = /Mac|iPhone|iPad/.test(navigator.platform);
    setShortcut(isMac ? "⌘ K" : "Ctrl K");
    const onShortcut = (event: KeyboardEvent) => {
      if ((isMac ? event.metaKey : event.ctrlKey) && event.key.toLowerCase() === "k") {
        event.preventDefault();
        searchInputRef.current?.focus();
      }
    };
    window.addEventListener("keydown", onShortcut);
    return () => window.removeEventListener("keydown", onShortcut);
  }, []);
  const searchResults = globalSearch.trim()
    ? searchItems.filter((item) => (item.label + " " + item.group).toLowerCase().includes(globalSearch.trim().toLowerCase())).slice(0, 8)
    : [];

  return <div className="min-h-screen bg-background text-foreground">
    <header className="sticky top-0 z-40 border-b border-border bg-surface/95 backdrop-blur-xl">
      <div className="flex h-16 items-center gap-5 px-4 lg:px-6">
        <NavLink to="/" className="flex shrink-0 items-center gap-2.5"><span className="flex size-8 items-center justify-center rounded-lg bg-primary text-on-primary"><Icon name="deployed_code" className="text-lg" /></span><span className="hidden text-sm font-semibold tracking-tight sm:block">Vikram Design System</span><span className="rounded border border-border px-1.5 py-0.5 text-[9px] text-foreground-tertiary">0.1</span></NavLink>
        <nav aria-label="Primary navigation" className="hidden min-w-0 flex-1 items-center gap-0.5 overflow-x-auto xl:flex">
          {headerNavigation.map((item) => <NavLink key={item.key} to={item.to} end={item.to === "/"} className={({ isActive }) => `whitespace-nowrap rounded-md px-3 py-2 text-xs font-medium transition-colors ${isActive || (item.key === "components" && isComponents) || (item.key === "patterns" && isPatterns) || (item.key === "templates" && isTemplates) || (item.key === "get-started" && !isComponents && !isPatterns && !isTemplates) ? "bg-surface-muted text-foreground" : "text-foreground-secondary hover:bg-surface-muted hover:text-foreground"}`}>{item.label}</NavLink>)}
        </nav>
        <div className="relative ml-auto min-w-0 flex-1 sm:flex-none">
          <Icon name="search" className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-sm text-foreground-tertiary" />
          <input
            ref={searchInputRef}
            value={globalSearch}
            onChange={(event) => setGlobalSearch(event.target.value)}
            onKeyDown={(event) => {
              if (event.key === "Escape") setGlobalSearch("");
              if (event.key === "Enter" && searchResults[0]) {
                navigate(searchResults[0].to);
                setGlobalSearch("");
              }
            }}
            type="search"
            aria-label="Search the design system"
            placeholder="Search library…"
            className="h-9 w-full rounded-md border border-border bg-background pl-9 pr-14 text-xs outline-none transition-colors placeholder:text-foreground-tertiary focus-visible:border-focus focus-visible:ring-2 focus-visible:ring-focus/15 sm:w-52 lg:w-60"
          />
          {!globalSearch && <kbd className="pointer-events-none absolute right-2.5 top-1/2 -translate-y-1/2 rounded border border-border bg-surface-muted px-1.5 py-0.5 text-[9px] text-foreground-tertiary">{shortcut}</kbd>}
          {globalSearch.trim().length > 0 && <div id="global-search-results" role="region" aria-label="Search suggestions" className="absolute right-0 top-11 z-50 max-h-[min(70vh,420px)] w-[min(340px,calc(100vw-32px))] overflow-y-auto rounded-lg border border-border bg-surface p-1.5 shadow-xl">
            {searchResults.length > 0 ? searchResults.map((item) => <NavLink key={item.to} to={item.to} onClick={() => setGlobalSearch("")} className="flex flex-col rounded-md px-3 py-2 text-left hover:bg-surface-muted focus-visible:bg-surface-muted focus-visible:outline-none">
              <span className="text-xs font-medium text-foreground">{item.label}</span>
              <span className="mt-0.5 text-[10px] text-foreground-tertiary">{item.group}</span>
            </NavLink>) : <p role="status" className="px-3 py-4 text-xs text-foreground-tertiary">No matching components, patterns or templates.</p>}
          </div>}
        </div>
        <div className="flex shrink-0 items-center gap-2">
          <Select label="Preview product brand" hideLabel value={brand} onChange={(event) => setBrand(event.target.value)} className="h-8 w-[112px] !py-0 text-[11px]" options={[{ label: "Default brand", value: "default" }, { label: "Ocean", value: "ocean" }, { label: "Forest", value: "forest" }]} />
          <div className="hidden h-8 items-center gap-0.5 rounded-md border border-border bg-background p-0.5 sm:flex">{(["light", "dark", "system"] as Appearance[]).map((mode) => <button key={mode} aria-label={`${mode} appearance`} aria-pressed={appearance === mode} onClick={() => setAppearance(mode)} className={`flex size-7 items-center justify-center rounded text-foreground-secondary hover:text-foreground ${appearance === mode ? "bg-surface-muted text-foreground" : ""}`}>{mode === "light" ? <svg aria-hidden="true" viewBox="0 0 24 24" className="size-4" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round"><circle cx="12" cy="12" r="4" /><path d="M12 2v2m0 16v2M4.93 4.93l1.42 1.42m11.3 11.3 1.42 1.42M2 12h2m16 0h2M4.93 19.07l1.42-1.42m11.3-11.3 1.42-1.42" /></svg> : mode === "dark" ? <svg aria-hidden="true" viewBox="0 0 24 24" className="size-4" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><path d="M20.2 15.2A8.5 8.5 0 0 1 8.8 3.8 8.5 8.5 0 1 0 20.2 15.2Z" /></svg> : <svg aria-hidden="true" viewBox="0 0 24 24" className="size-4" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><rect x="3" y="4" width="18" height="13" rx="2" /><path d="M8 21h8m-4-4v4" /></svg>}</button>)}</div>
          <button className="rounded-md border border-border p-2 xl:hidden" onClick={() => setMobileOpen((value) => !value)} aria-label="Toggle primary navigation" aria-expanded={mobileOpen}><Icon name="menu" /></button>
        </div>
      </div>
      <nav aria-label="Primary navigation" className={`flex flex-wrap gap-1 border-t border-border px-3 py-2 xl:hidden ${mobileOpen ? "" : "hidden"}`}>{headerNavigation.map((item) => <NavLink key={item.key} to={item.to} onClick={() => setMobileOpen(false)} className={({ isActive }) => `whitespace-nowrap rounded-md px-3 py-2 text-xs ${isActive || (item.key === "components" && isComponents) || (item.key === "patterns" && isPatterns) || (item.key === "templates" && isTemplates) || (item.key === "get-started" && !isComponents && !isPatterns && !isTemplates) ? "bg-surface-muted font-semibold" : "text-foreground-secondary"}`}>{item.label}</NavLink>)}</nav>
      {(isComponents || isPatterns || isTemplates) && <div className="border-t border-border px-4 py-2 lg:hidden"><Select label="Choose library item" hideLabel value={location.pathname.split("/")[2] ?? ""} onChange={(event) => navigate((isComponents ? "/components/" : isPatterns ? "/patterns/" : "/templates/") + event.target.value)} className="h-9 w-full text-xs" placeholder="Choose an item" options={isComponents ? componentGroups.flatMap((group) => group.items.map((item) => ({ value: item.id, label: group.label + " · " + item.label }))) : isPatterns ? patternGroups.flatMap((group) => group.items.map((item) => ({ value: item.id, label: group.label + " · " + item.label }))) : templateGroups.flatMap((group) => group.items.map((item) => ({ value: item.id, label: group.label + " · " + item.label })))} /></div>}
    </header>

    <div className={`mx-auto grid min-h-[calc(100vh-64px)] max-w-[1920px] ${showRightRail ? "grid-cols-1 lg:grid-cols-[248px_minmax(0,1fr)] 2xl:grid-cols-[248px_minmax(0,1fr)_200px]" : "grid-cols-1 lg:grid-cols-[248px_minmax(0,1fr)]"}`}>
      <aside className="hidden border-r border-border bg-surface/40 lg:block">
        <div className="sticky top-16 flex max-h-[calc(100vh-64px)] min-h-[calc(100vh-64px)] flex-col">
          <div className="border-b border-border px-5 py-5"><p className="text-[10px] font-semibold uppercase tracking-[0.14em] text-foreground-tertiary">{activeMain.label}</p><p className="mt-1 text-xs leading-5 text-foreground-secondary">{sectionDescriptions[activeMain.key]}</p></div>
          {isComponents ? <>
            <div className="px-4 py-4"><div className="relative"><Icon name="search" className="absolute left-2.5 top-2 text-sm text-foreground-tertiary" /><input value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Find a component…" aria-label="Find a component" className="h-9 w-full rounded-md border border-border bg-background pl-8 pr-2 text-xs outline-none focus-visible:ring-2 focus-visible:ring-focus" /></div></div>
            <nav aria-label="Component navigation" className="min-h-0 flex-1 overflow-y-auto px-3 pb-6">{filteredGroups.map((group) => <div key={group.label} className="mb-5"><p className="px-2 pb-2 text-[10px] font-semibold uppercase tracking-wider text-foreground-tertiary">{group.label}</p><div className="space-y-0.5">{group.items.map((item) => <NavLink key={item.id} to={`/components/${item.id}`} className={({ isActive }) => `block rounded-md px-2.5 py-2 text-xs transition-colors ${isActive ? "bg-primary/10 font-semibold text-foreground" : "text-foreground-secondary hover:bg-surface-muted hover:text-foreground"}`}>{item.label}</NavLink>)}</div></div>)}{!filteredGroups.length && <p className="px-2 py-5 text-xs text-foreground-tertiary">No components found.</p>}</nav>
          </> : isPatterns ? <nav aria-label="Pattern navigation" className="flex-1 overflow-y-auto px-3 py-4">{patternGroups.map((group) => <div key={group.label} className="mb-5"><p className="px-2 pb-2 text-[10px] font-semibold uppercase tracking-wider text-foreground-tertiary">{group.label}</p><div className="space-y-0.5">{group.items.map((item) => <NavLink key={item.id} to={"/patterns/" + item.id} className={({ isActive }) => "block rounded-md px-2.5 py-2.5 text-xs transition-colors " + (isActive ? "bg-primary/10 font-semibold text-foreground" : "text-foreground-secondary hover:bg-surface-muted hover:text-foreground")}>{item.label}</NavLink>)}</div></div>)}</nav>
          : isTemplates ? <nav aria-label="Template navigation" className="flex-1 overflow-y-auto px-3 py-4">{templateGroups.map((group) => <div key={group.label} className="mb-5"><p className="px-2 pb-2 text-[10px] font-semibold uppercase tracking-wider text-foreground-tertiary">{group.label}</p><div className="space-y-0.5">{group.items.map((item) => <NavLink key={item.id} to={`/templates/${item.id}`} className={({ isActive }) => `block rounded-md px-2.5 py-2.5 text-xs transition-colors ${isActive ? "bg-primary/10 font-semibold text-foreground" : "text-foreground-secondary hover:bg-surface-muted hover:text-foreground"}`}>{item.label}</NavLink>)}</div></div>)}</nav>
          : <nav aria-label="Get started navigation" className="flex-1 space-y-1 overflow-y-auto px-3 py-4">{documentationNavigation.map((item) => <NavLink key={item.key} to={item.to} end className={({ isActive }) => `block rounded-md px-2.5 py-2.5 text-xs transition-colors ${isActive ? "bg-primary/10 font-semibold text-foreground" : "text-foreground-secondary hover:bg-surface-muted hover:text-foreground"}`}>{item.label}</NavLink>)}</nav>}
          <div className="border-t border-border px-5 py-4 text-[10px] text-foreground-tertiary">Shared foundation · v0.1.0</div>
        </div>
      </aside>

      <main id="main-content" className="min-w-0 px-5 py-8 sm:px-7 lg:px-9 xl:px-10">
        <div className="mx-auto w-full max-w-[1120px]"><Outlet /></div>
      </main>

      {showRightRail && <aside className="hidden border-l border-border bg-surface/30 2xl:block"><div className="sticky top-16 px-4 py-7"><p className="mb-3 text-[10px] font-semibold uppercase tracking-[0.14em] text-foreground-tertiary">{showOnThisPage ? "On this page" : "In this section"}</p>{showOnThisPage ? <nav aria-label="On this page" className="space-y-1 text-xs"><a href="#component-overview" className="block rounded-md px-2.5 py-2 font-medium text-foreground hover:bg-surface-muted">Overview</a><a href="#interactive-example" className="block rounded-md px-2.5 py-2 text-foreground-secondary hover:bg-surface-muted hover:text-foreground">Interactive example</a><a href="#usage-guidance" className="block rounded-md px-2.5 py-2 text-foreground-secondary hover:bg-surface-muted hover:text-foreground">Usage guidance</a><a href="#implementation-notes" className="block rounded-md px-2.5 py-2 text-foreground-secondary hover:bg-surface-muted hover:text-foreground">Implementation notes</a></nav> : <nav aria-label="Related pages" className="space-y-1 text-xs">{activeGroup?.items.map((item) => <NavLink key={item.id} to={`${isPatterns ? "/patterns/" : "/templates/"}${item.id}`} className={({isActive}) => `block rounded-md px-2.5 py-2 transition-colors ${isActive ? "bg-primary/10 font-medium text-foreground" : "text-foreground-secondary hover:bg-surface-muted hover:text-foreground"}`}>{item.label}</NavLink>)}</nav>}</div></aside>}
    </div>
  </div>;
}
