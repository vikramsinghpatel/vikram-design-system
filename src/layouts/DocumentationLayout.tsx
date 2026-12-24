import { useEffect, useState } from "react";
import { Boxes, Menu, Search } from "lucide-react";
import { NavLink, Outlet, useLocation, useNavigate } from "react-router-dom";
import { useTheme, type Appearance } from "../providers/ThemeProvider";
import { primaryNavigation, documentationNavigation, componentGroups, patternGroups, templateGroups, marketingSectionGroups } from "../config/navigation";
import { Select } from "../components/ui/forms/FormControls";
import { CommandPalette } from "../components/ui/navigation/CommandPalette";

const navigationIcons = { deployed_code: Boxes, menu: Menu, search: Search };

function Icon({ name, className = "" }: { name: keyof typeof navigationIcons; className?: string }) {
  const IconComponent = navigationIcons[name];
  return <IconComponent aria-hidden="true" className={className} />;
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
  sections: "Reusable marketing content sections",
};

export function DocumentationLayout() {
  const { appearance, setAppearance, brand, setBrand } = useTheme();
  const location = useLocation();
  const navigate = useNavigate();
  const [query, setQuery] = useState("");
  const [mobileOpen, setMobileOpen] = useState(false);
  useEffect(() => {
    if (!mobileOpen) return;
    const closeOnEscape = (event: KeyboardEvent) => { if (event.key === "Escape") setMobileOpen(false); };
    window.addEventListener("keydown", closeOnEscape);
    return () => window.removeEventListener("keydown", closeOnEscape);
  }, [mobileOpen]);
  const activeMain = [...primaryNavigation, ...documentationNavigation].find((item) => item.key === (location.pathname.split("/")[1] || "get-started")) ?? primaryNavigation[0];
  const headerNavigation = primaryNavigation;
  const isComponents = location.pathname.startsWith("/components");
  const isPatterns = location.pathname.startsWith("/patterns");
  const isTemplates = location.pathname.startsWith("/templates");
  const isSections = location.pathname.startsWith("/sections");
  const showOnThisPage = isComponents && location.pathname !== "/components";
  const detailPath = location.pathname.split("/")[2];
  const activeGroup = isPatterns ? patternGroups.find((group) => group.items.some((item) => item.id === detailPath)) : isTemplates ? templateGroups.find((group) => group.items.some((item) => item.id === detailPath)) : isSections ? marketingSectionGroups.find((group) => group.items.some((item) => item.id === detailPath)) : undefined;
  const showRightRail = showOnThisPage || (!!detailPath && !!activeGroup);
  const sidebarGroups = isComponents ? componentGroups : isPatterns ? patternGroups : isTemplates ? templateGroups : isSections ? marketingSectionGroups : [];
  const filteredGroups = sidebarGroups.map((group) => ({ ...group, items: group.items.filter((item) => item.label.toLowerCase().includes(query.trim().toLowerCase())) })).filter((group) => group.items.length);
  const searchItems = [
    ...documentationNavigation.map((item) => ({ label: item.label, group: "Get started", to: item.to })),
    ...componentGroups.flatMap((group) => group.items.map((item) => ({ label: item.label, group: "Components · " + group.label, to: "/components/" + item.id }))),
    ...patternGroups.flatMap((group) => group.items.map((item) => ({ label: item.label, group: "Patterns · " + group.label, to: "/patterns/" + item.id }))),
    ...templateGroups.flatMap((group) => group.items.map((item) => ({ label: item.label, group: "Templates · " + group.label, to: "/templates/" + item.id }))),
    ...marketingSectionGroups.flatMap((group) => group.items.map((item) => ({ label: item.label, group: "Marketing sections · " + group.label, to: "/sections/" + item.id }))),
  ];
  return <div className="min-h-screen bg-background text-foreground">
    <a href="#main-content" className="sr-only z-[100] rounded-md bg-primary px-4 py-2 text-sm font-medium text-on-primary focus:not-sr-only focus:fixed focus:left-4 focus:top-4">Skip to main content</a>
    <header className="sticky top-0 z-40 border-b border-border bg-surface/95 backdrop-blur-xl">
      <div className="flex h-[72px] items-center gap-6 px-5 lg:px-8">
        <NavLink to="/" className="flex shrink-0 items-center gap-2.5"><span className="flex size-10 items-center justify-center rounded-2xl bg-secondary text-secondary-foreground"><Icon name="deployed_code" className="size-5" /></span><span className="hidden text-base font-semibold tracking-tight sm:block">Vikram Design System</span><span className="hidden rounded-full bg-surface-muted px-2.5 py-1 text-xs font-medium text-foreground-secondary md:inline-flex">0.1</span></NavLink>
        <nav aria-label="Primary navigation" className="hidden min-w-0 flex-1 items-center gap-0.5 overflow-x-auto xl:flex">
          {headerNavigation.map((item) => <NavLink key={item.key} to={item.to} end={item.to === "/"} className={({ isActive }) => `whitespace-nowrap rounded-full px-4 py-2.5 text-sm font-medium transition-colors ${isActive || (item.key === "components" && isComponents) || (item.key === "patterns" && isPatterns) || (item.key === "templates" && isTemplates) || (item.key === "sections" && isSections) || (item.key === "get-started" && !isComponents && !isPatterns && !isTemplates && !isSections) ? "bg-secondary text-secondary-foreground" : "text-foreground-secondary hover:bg-surface-muted hover:text-foreground"}`}>{item.label}</NavLink>)}
        </nav>
        <div className="relative ml-auto min-w-0 flex-1 sm:flex-none">
          <CommandPalette items={searchItems} onSelect={(item) => { if (item.to) navigate(item.to); }} />
        </div>
        <div className="flex shrink-0 items-center gap-2">
          <div className="hidden md:block"><Select label="Preview product brand" hideLabel value={brand} onChange={(event) => setBrand(event.target.value)} className="h-9 w-[128px] !py-0 text-sm" options={[{ label: "Default brand", value: "default" }, { label: "Ocean", value: "ocean" }, { label: "Forest", value: "forest" }]} /></div>
          <div className="hidden h-10 items-center gap-1 rounded-full border border-border bg-surface-muted p-1 xl:flex">{(["light", "dark", "system"] as Appearance[]).map((mode) => <button key={mode} aria-label={`${mode} appearance`} aria-pressed={appearance === mode} onClick={() => setAppearance(mode)} className={`flex size-8 items-center justify-center rounded-full text-foreground-secondary transition-colors hover:text-foreground ${appearance === mode ? "bg-surface text-foreground shadow-sm" : ""}`}>{mode === "light" ? <svg aria-hidden="true" viewBox="0 0 24 24" className="size-4" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round"><circle cx="12" cy="12" r="4" /><path d="M12 2v2m0 16v2M4.93 4.93l1.42 1.42m11.3 11.3 1.42 1.42M2 12h2m16 0h2M4.93 19.07l1.42-1.42m11.3-11.3 1.42-1.42" /></svg> : mode === "dark" ? <svg aria-hidden="true" viewBox="0 0 24 24" className="size-4" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><path d="M20.2 15.2A8.5 8.5 0 0 1 8.8 3.8 8.5 8.5 0 1 0 20.2 15.2Z" /></svg> : <svg aria-hidden="true" viewBox="0 0 24 24" className="size-4" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><rect x="3" y="4" width="18" height="13" rx="2" /><path d="M8 21h8m-4-4v4" /></svg>}</button>)}</div>
          <button className="flex size-10 shrink-0 items-center justify-center rounded-full transition-colors hover:bg-surface-muted focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus xl:hidden" onClick={() => setMobileOpen((value) => !value)} aria-label={mobileOpen ? "Close navigation menu" : "Open navigation menu"} aria-expanded={mobileOpen} aria-controls="mobile-primary-navigation"><Icon name="menu" /></button>
        </div>
      </div>
      <div id="mobile-primary-navigation" className={`border-t border-border bg-surface px-4 pb-4 pt-3 shadow-lg xl:hidden ${mobileOpen ? "block" : "hidden"}`}><nav aria-label="Primary navigation" className="grid grid-cols-2 gap-1.5 sm:grid-cols-3">{headerNavigation.map((item) => <NavLink key={item.key} to={item.to} onClick={() => setMobileOpen(false)} className={({ isActive }) => `flex min-h-11 items-center rounded-xl px-3 py-2.5 text-sm font-medium transition-colors ${isActive || (item.key === "components" && isComponents) || (item.key === "patterns" && isPatterns) || (item.key === "templates" && isTemplates) || (item.key === "sections" && isSections) || (item.key === "get-started" && !isComponents && !isPatterns && !isTemplates && !isSections) ? "bg-secondary text-secondary-foreground" : "text-foreground-secondary hover:bg-surface-muted hover:text-foreground"}`}>{item.label}</NavLink>)}</nav><div className="mt-3 grid grid-cols-1 gap-3 border-t border-border pt-3 sm:grid-cols-2"><div><p className="mb-1.5 px-1 text-xs font-medium text-foreground-tertiary">Preview brand</p><Select label="Preview product brand" hideLabel value={brand} onChange={(event) => setBrand(event.target.value)} className="h-10 w-full text-sm" options={[{ label: "Default brand", value: "default" }, { label: "Ocean", value: "ocean" }, { label: "Forest", value: "forest" }]} /></div><div><p className="mb-1.5 px-1 text-xs font-medium text-foreground-tertiary">Appearance</p><div className="flex h-10 items-center gap-1 rounded-full border border-border bg-surface-muted p-1">{(["light", "dark", "system"] as Appearance[]).map((mode) => <button key={mode} aria-label={`${mode} appearance`} aria-pressed={appearance === mode} onClick={() => setAppearance(mode)} className={`flex h-8 flex-1 items-center justify-center rounded-full text-xs font-medium capitalize transition-colors ${appearance === mode ? "bg-surface text-foreground shadow-sm" : "text-foreground-secondary hover:text-foreground"}`}>{mode}</button>)}</div></div></div></div>
      {(isComponents || isPatterns || isTemplates || isSections) && <div className="border-t border-border px-4 py-2 lg:hidden"><Select label="Choose library item" hideLabel value={location.pathname.split("/")[2] ?? ""} onChange={(event) => navigate((isComponents ? "/components/" : isPatterns ? "/patterns/" : isTemplates ? "/templates/" : "/sections/") + event.target.value)} className="h-10 w-full text-sm" placeholder="Choose an item" options={isComponents ? componentGroups.flatMap((group) => group.items.map((item) => ({ value: item.id, label: group.label + " · " + item.label }))) : isPatterns ? patternGroups.flatMap((group) => group.items.map((item) => ({ value: item.id, label: group.label + " · " + item.label }))) : isTemplates ? templateGroups.flatMap((group) => group.items.map((item) => ({ value: item.id, label: group.label + " · " + item.label }))) : marketingSectionGroups.flatMap((group) => group.items.map((item) => ({ value: item.id, label: group.label + " · " + item.label })))} /></div>}
    </header>

    <div className={`mx-auto grid min-h-[calc(100vh-72px)] max-w-[1920px] ${showRightRail ? "grid-cols-1 lg:grid-cols-[272px_minmax(0,1fr)] 2xl:grid-cols-[272px_minmax(0,1fr)_220px]" : "grid-cols-1 lg:grid-cols-[272px_minmax(0,1fr)]"}`}>
      <aside className="hidden border-r border-border bg-background lg:block">
        <div className="sticky top-[72px] flex max-h-[calc(100vh-72px)] min-h-[calc(100vh-72px)] flex-col">
          <div className="border-b border-border px-5 py-5"><p className="text-xs font-semibold uppercase tracking-[0.12em] text-foreground-tertiary">{activeMain.label}</p><p className="mt-1 text-xs leading-5 text-foreground-secondary">{sectionDescriptions[activeMain.key]}</p></div>
          {(isComponents || isPatterns || isTemplates || isSections) ? <>
            <div className="px-4 py-4"><div className="relative"><Icon name="search" className="absolute left-2.5 top-2.5 size-4 text-foreground-tertiary" /><input value={query} onChange={(event) => setQuery(event.target.value)} placeholder={`Find a ${isComponents ? "component" : isPatterns ? "pattern" : isTemplates ? "template" : "section"}…`} aria-label={`Find a ${isComponents ? "component" : isPatterns ? "pattern" : isTemplates ? "template" : "section"}`} className="h-10 w-full rounded-full border border-border bg-surface-muted pl-9 pr-3 text-sm outline-none transition-colors placeholder:text-foreground-tertiary focus-visible:border-primary focus-visible:bg-surface focus-visible:ring-2 focus-visible:ring-focus" /></div></div>
            <nav aria-label={`${isComponents ? "Component" : isPatterns ? "Pattern" : isTemplates ? "Template" : "Marketing section"} navigation`} className="min-h-0 flex-1 overflow-y-auto px-3 pb-6">{filteredGroups.map((group) => <div key={group.label} className="mb-5"><p className="px-3 pb-2 text-xs font-medium text-foreground-tertiary">{group.label}</p><div className="space-y-0.5">{group.items.map((item) => <NavLink key={item.id} to={`/${isComponents ? "components" : isPatterns ? "patterns" : isTemplates ? "templates" : "sections"}/${item.id}`} className={({ isActive }) => `block rounded-full px-3 py-2.5 text-sm transition-colors ${isActive ? "bg-secondary font-medium text-secondary-foreground" : "text-foreground-secondary hover:bg-surface-muted hover:text-foreground"}`}>{item.label}</NavLink>)}</div></div>)}{!filteredGroups.length && <p className="px-3 py-6 text-sm text-foreground-tertiary">No matching items.</p>}</nav>
          </> : <nav aria-label="Get started navigation" className="flex-1 space-y-1 overflow-y-auto px-3 py-4">{documentationNavigation.map((item) => <NavLink key={item.key} to={item.to} end className={({ isActive }) => `block rounded-full px-3 py-2.5 text-sm transition-colors ${isActive ? "bg-secondary font-semibold text-secondary-foreground" : "text-foreground-secondary hover:bg-surface-muted hover:text-foreground"}`}>{item.label}</NavLink>)}</nav>}
          <div className="border-t border-border px-5 py-4 text-xs text-foreground-tertiary">Shared foundation · v0.1.0</div>
        </div>
      </aside>

      <main id="main-content" className="min-w-0 px-5 py-8 sm:px-7 lg:px-9 xl:px-10">
        <div className="mx-auto w-full max-w-[1200px]"><Outlet /></div>
      </main>

      {showRightRail && <aside className="hidden border-l border-border bg-background 2xl:block"><div className="sticky top-[72px] px-4 py-7"><p className="mb-3 text-xs font-semibold uppercase tracking-[0.12em] text-foreground-tertiary">{showOnThisPage ? "On this page" : "In this section"}</p>{showOnThisPage ? <nav aria-label="On this page" className="space-y-1 text-xs"><a href="#component-overview" className="block rounded-md px-2.5 py-2 font-medium text-foreground hover:bg-surface-muted">Overview</a><a href="#interactive-example" className="block rounded-md px-2.5 py-2 text-foreground-secondary hover:bg-surface-muted hover:text-foreground">Examples</a><a href="#usage-guidance" className="block rounded-md px-2.5 py-2 text-foreground-secondary hover:bg-surface-muted hover:text-foreground">Usage & accessibility</a><a href="#implementation-notes" className="block rounded-md px-2.5 py-2 text-foreground-secondary hover:bg-surface-muted hover:text-foreground">Implementation & API</a></nav> : <nav aria-label="Related pages" className="space-y-1 text-xs">{activeGroup?.items.map((item) => <NavLink key={item.id} to={`${isPatterns ? "/patterns/" : isTemplates ? "/templates/" : "/sections/"}${item.id}`} className={({isActive}) => `block rounded-md px-2.5 py-2 transition-colors ${isActive ? "bg-secondary font-medium text-secondary-foreground" : "text-foreground-secondary hover:bg-surface-muted hover:text-foreground"}`}>{item.label}</NavLink>)}</nav>}</div></aside>}
    </div>
  </div>;
}
