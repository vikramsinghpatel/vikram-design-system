import { useEffect, useMemo, useState } from "react";
import {
  BookOpen,
  Boxes,
  ChevronRight,
  Code2,
  Component,
  Layers3,
  LayoutDashboard,
  Menu,
  Moon,
  PanelsTopLeft,
  Palette,
  PanelLeftClose,
  PanelLeftOpen,
  Search,
  Sun,
  X,
  Monitor,
  Workflow,
  Megaphone,
} from "lucide-react";
import { NavLink, Outlet, useLocation, useNavigate } from "react-router-dom";
import { useTheme, type Appearance } from "../providers/ThemeProvider";
import {
  primaryNavigation,
  documentationNavigation,
  componentGroups,
  patternGroups,
  templateGroups,
  marketingSectionGroups,
} from "../config/navigation";
import { Select } from "../components/ui/forms/FormControls";
import { CommandPalette } from "../components/ui/navigation/CommandPalette";

const primaryIcons = {
  "get-started": LayoutDashboard,
  components: Component,
  patterns: Workflow,
  templates: PanelsTopLeft,
  sections: Megaphone,
};

const resourceIcons = {
  branding: Palette,
  foundations: Layers3,
  tokens: Boxes,
  guidelines: BookOpen,
  developers: Code2,
};

const appearanceOptions: { value: Appearance; label: string; Icon: typeof Sun }[] = [
  { value: "light", label: "Light theme", Icon: Sun },
  { value: "dark", label: "Dark theme", Icon: Moon },
  { value: "system", label: "Use device theme", Icon: Monitor },
];

function getActiveSection(pathname: string) {
  const librarySection = primaryNavigation.find((item) =>
    item.key !== "get-started" && pathname.startsWith(`/${item.key}`),
  );
  if (librarySection) return librarySection;
  return documentationNavigation.find((item) =>
    item.to === "/" ? pathname === "/" : pathname.startsWith(item.to),
  ) ?? primaryNavigation[0];
}

export function DocumentationLayout() {
  const { appearance, setAppearance, brand, setBrand } = useTheme();
  const location = useLocation();
  const navigate = useNavigate();
  const [query, setQuery] = useState("");
  const [mobileOpen, setMobileOpen] = useState(false);
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);

  const pathname = location.pathname;
  const isComponents = pathname.startsWith("/components");
  const isPatterns = pathname.startsWith("/patterns");
  const isTemplates = pathname.startsWith("/templates");
  const isSections = pathname.startsWith("/sections");
  const isLibrary = isComponents || isPatterns || isTemplates || isSections;
  const libraryType = isComponents ? "component" : isPatterns ? "pattern" : isTemplates ? "template" : "marketing section";
  const libraryPath = isComponents ? "/components/" : isPatterns ? "/patterns/" : isTemplates ? "/templates/" : "/sections/";
  const sidebarGroups = isComponents ? componentGroups : isPatterns ? patternGroups : isTemplates ? templateGroups : marketingSectionGroups;
  const detailPath = pathname.split("/")[2];
  const activeGroup = isPatterns
    ? patternGroups.find((group) => group.items.some((item) => item.id === detailPath))
    : isTemplates
      ? templateGroups.find((group) => group.items.some((item) => item.id === detailPath))
      : isSections
        ? marketingSectionGroups.find((group) => group.items.some((item) => item.id === detailPath))
        : undefined;
  const showOnThisPage = isComponents && pathname !== "/components";
  const showRightRail = showOnThisPage || (!!detailPath && !!activeGroup);
  const activeSection = getActiveSection(pathname);

  useEffect(() => {
    setMobileOpen(false);
    setQuery("");
  }, [pathname]);

  useEffect(() => {
    if (!mobileOpen) return;
    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") setMobileOpen(false);
    };
    window.addEventListener("keydown", closeOnEscape);
    return () => window.removeEventListener("keydown", closeOnEscape);
  }, [mobileOpen]);

  const filteredGroups = useMemo(
    () => sidebarGroups
      .map((group) => ({
        ...group,
        items: group.items.filter((item) => item.label.toLowerCase().includes(query.trim().toLowerCase())),
      }))
      .filter((group) => group.items.length),
    [sidebarGroups, query],
  );

  const searchItems = [
    ...primaryNavigation.map((item) => ({ label: item.label, group: "Explore", to: item.to })),
    ...documentationNavigation.filter((item) => item.to !== "/").map((item) => ({ label: item.label, group: "Resources", to: item.to })),
    ...componentGroups.flatMap((group) => group.items.map((item) => ({ label: item.label, group: "Components · " + group.label, to: "/components/" + item.id }))),
    ...patternGroups.flatMap((group) => group.items.map((item) => ({ label: item.label, group: "Patterns · " + group.label, to: "/patterns/" + item.id }))),
    ...templateGroups.flatMap((group) => group.items.map((item) => ({ label: item.label, group: "Templates · " + group.label, to: "/templates/" + item.id }))),
    ...marketingSectionGroups.flatMap((group) => group.items.map((item) => ({ label: item.label, group: "Marketing · " + group.label, to: "/sections/" + item.id }))),
  ];

  const renderSidebar = (collapsed = false, showCollapseToggle = true) => (
    <div className={`flex min-h-full flex-col ${collapsed ? "items-center" : ""}`}>
      {showCollapseToggle && <div className={`flex w-full items-center ${collapsed ? "justify-center px-2 py-4" : "justify-end px-4 py-3"}`}>
        <button
          type="button"
          onClick={() => setSidebarCollapsed((value) => !value)}
          aria-label={sidebarCollapsed ? "Expand sidebar" : "Collapse sidebar"}
          aria-pressed={sidebarCollapsed}
          title={sidebarCollapsed ? "Expand sidebar" : "Collapse sidebar"}
          className="flex size-9 items-center justify-center rounded-full text-foreground-secondary transition-colors hover:bg-surface-muted hover:text-foreground focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus"
        >
          {collapsed ? <PanelLeftOpen aria-hidden="true" className="size-[18px]" /> : <PanelLeftClose aria-hidden="true" className="size-[18px]" />}
        </button>
      </div>}
      <div className={`w-full pb-3 ${collapsed ? "px-2" : "px-4"}`}>
        {!collapsed && <p className="px-3 text-[11px] font-semibold uppercase tracking-[0.12em] text-foreground-tertiary">Explore</p>}
        <nav aria-label="Main navigation" className="mt-2 space-y-1">
          {primaryNavigation.map((item) => {
            const Icon = primaryIcons[item.key as keyof typeof primaryIcons];
            return (
              <NavLink
                key={item.key}
                to={item.to}
                end={item.key === "get-started"}
                title={collapsed ? item.label : undefined}
                aria-label={collapsed ? item.label : undefined}
                className={({ isActive }) => `group flex min-h-11 items-center ${collapsed ? "justify-center px-0" : "gap-3 px-3.5"} rounded-full text-sm transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus ${isActive || (item.key !== "get-started" && pathname.startsWith(`/${item.key}`)) ? "bg-secondary text-secondary-foreground" : "text-foreground-secondary hover:bg-surface-muted hover:text-foreground"}`}
              >
                <Icon aria-hidden="true" className="size-[18px] shrink-0" strokeWidth={1.9} />
                {!collapsed && <span className="min-w-0 flex-1 truncate">{item.label}</span>}
                {!collapsed && (isComponents && item.key === "components") && <ChevronRight aria-hidden="true" className="size-4 opacity-60" />}
              </NavLink>
            );
          })}
        </nav>
      </div>

      {!collapsed && <div className="mx-5 border-t border-border" />}

      <div className={`w-full pb-3 pt-4 ${collapsed ? "px-2" : "px-4"}`}>
        {!collapsed && <p className="px-3 text-[11px] font-semibold uppercase tracking-[0.12em] text-foreground-tertiary">Resources</p>}
        <nav aria-label="Documentation resources" className="mt-2 space-y-1">
          {documentationNavigation.filter((item) => item.to !== "/").map((item) => {
            const Icon = resourceIcons[item.key as keyof typeof resourceIcons];
            return (
              <NavLink
                key={item.key}
                to={item.to}
                title={collapsed ? item.label : undefined}
                aria-label={collapsed ? item.label : undefined}
                className={({ isActive }) => `flex min-h-10 items-center ${collapsed ? "justify-center px-0" : "gap-3 px-3.5"} rounded-full text-sm transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus ${isActive ? "bg-secondary text-secondary-foreground" : "text-foreground-secondary hover:bg-surface-muted hover:text-foreground"}`}
              >
                <Icon aria-hidden="true" className="size-[18px] shrink-0" strokeWidth={1.9} />
                {!collapsed && <span>{item.label}</span>}
              </NavLink>
            );
          })}
        </nav>
      </div>

      {!collapsed && isLibrary && (
        <>
          <div className="mx-5 border-t border-border" />
          <div className="flex min-h-0 flex-1 flex-col px-4 pb-3 pt-4">
            <div className="flex items-center justify-between px-3">
              <p className="text-[11px] font-semibold uppercase tracking-[0.12em] text-foreground-tertiary">Browse {libraryType}s</p>
              <span className="text-[11px] tabular-nums text-foreground-tertiary">
                {sidebarGroups.reduce((total, group) => total + group.items.length, 0)}
              </span>
            </div>
            <label className="relative mt-3 block">
              <Search aria-hidden="true" className="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-foreground-tertiary" />
              <input
                value={query}
                onChange={(event) => setQuery(event.target.value)}
                placeholder={`Find a ${libraryType}…`}
                aria-label={`Find a ${libraryType}`}
                className="h-10 w-full rounded-full border border-border bg-surface-muted pl-9 pr-3 text-sm outline-none transition-colors placeholder:text-foreground-tertiary focus-visible:border-primary focus-visible:bg-surface focus-visible:ring-2 focus-visible:ring-focus"
              />
            </label>
            <nav aria-label={`${libraryType} navigation`} className="mt-3 pb-4">
              {filteredGroups.map((group) => (
                <div key={group.label} className="mb-4">
                  <p className="px-3 pb-1.5 pt-2 text-xs font-medium text-foreground-tertiary">{group.label}</p>
                  <div className="space-y-0.5">
                    {group.items.map((item) => (
                      <NavLink
                        key={item.id}
                        to={libraryPath + item.id}
                        className={({ isActive }) => `block min-h-9 rounded-full px-3.5 py-2 text-[13px] transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus ${isActive ? "bg-secondary font-medium text-secondary-foreground" : "text-foreground-secondary hover:bg-surface-muted hover:text-foreground"}`}
                      >
                        {item.label}
                      </NavLink>
                    ))}
                  </div>
                </div>
              ))}
              {!filteredGroups.length && <p className="px-3 py-6 text-sm text-foreground-tertiary">No matching items.</p>}
            </nav>
          </div>
        </>
      )}

      {!collapsed && <div className="mt-auto border-t border-border px-5 py-4">
        <div className="md:hidden">
          <p className="mb-2 text-xs font-medium text-foreground-secondary">Preview brand</p>
          <Select
            label="Preview product brand"
            hideLabel
            value={brand}
            onChange={(event) => setBrand(event.target.value)}
            className="h-10 w-full text-sm"
            options={[
              { label: "Default brand", value: "default" },
              { label: "Ocean", value: "ocean" },
              { label: "Forest", value: "forest" },
            ]}
          />
        </div>
        <div className="mt-3 flex items-center justify-between sm:hidden">
          <span className="text-xs font-medium text-foreground-secondary">Appearance</span>
          <div role="group" aria-label="Appearance" className="flex items-center gap-0.5 rounded-full bg-surface-muted p-1">
            {appearanceOptions.map(({ value, label, Icon }) => (
              <button
                key={value}
                type="button"
                aria-label={label}
                aria-pressed={appearance === value}
                onClick={() => setAppearance(value)}
                className={`flex size-8 items-center justify-center rounded-full transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus ${appearance === value ? "bg-surface text-foreground shadow-sm" : "text-foreground-secondary hover:text-foreground"}`}
              >
                <Icon aria-hidden="true" className="size-4" />
              </button>
            ))}
          </div>
        </div>
        <p className="mt-3 text-xs font-medium text-foreground-secondary">Vikram Design System</p>
        <p className="mt-0.5 text-[11px] text-foreground-tertiary">Shared foundation · v0.1.0</p>
      </div>}
    </div>
  );

  return (
    <div className="min-h-screen bg-background text-foreground">
      <a href="#main-content" className="sr-only z-[100] rounded-md bg-primary px-4 py-2 text-sm font-medium text-on-primary focus:not-sr-only focus:fixed focus:left-4 focus:top-4">
        Skip to main content
      </a>

      <header className="sticky top-0 z-40 flex h-16 items-center gap-3 border-b border-border bg-surface px-4 sm:px-6">
        <button
          type="button"
          onClick={() => setMobileOpen((value) => !value)}
          aria-label={mobileOpen ? "Close navigation" : "Open navigation"}
          aria-expanded={mobileOpen}
          aria-controls={mobileOpen ? "mobile-navigation-drawer" : undefined}
          className="flex size-10 shrink-0 items-center justify-center rounded-full text-foreground-secondary transition-colors hover:bg-surface-muted hover:text-foreground focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus lg:hidden"
        >
          {mobileOpen ? <X aria-hidden="true" className="size-5" /> : <Menu aria-hidden="true" className="size-5" />}
        </button>

        <NavLink to="/" className="flex min-w-0 shrink-0 items-center gap-3 rounded-lg focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-focus">
          <span className="flex size-9 items-center justify-center rounded-xl bg-primary text-on-primary">
            <Boxes aria-hidden="true" className="size-[19px]" strokeWidth={2} />
          </span>
          <span className="hidden min-w-0 sm:block">
            <span className="block truncate text-sm font-semibold tracking-tight">Vikram Design System</span>
            <span className="block text-[11px] leading-4 text-foreground-tertiary">Product UI foundation</span>
          </span>
        </NavLink>

        <div className="ml-auto flex min-w-0 flex-1 items-center justify-end gap-2 sm:gap-3">
          <div className="min-w-0 flex-1 sm:flex-none">
            <CommandPalette items={searchItems} onSelect={(item) => { if (item.to) navigate(item.to); }} />
          </div>
          <div className="hidden md:block">
            <Select
              label="Preview product brand"
              hideLabel
              value={brand}
              onChange={(event) => setBrand(event.target.value)}
              className="h-10 w-[136px] !py-0 text-sm"
              options={[
                { label: "Default brand", value: "default" },
                { label: "Ocean", value: "ocean" },
                { label: "Forest", value: "forest" },
              ]}
            />
          </div>
          <div aria-label="Appearance" role="group" className="hidden items-center gap-0.5 rounded-full bg-surface-muted p-1 sm:flex">
            {appearanceOptions.map(({ value, label, Icon }) => (
              <button
                key={value}
                type="button"
                aria-label={label}
                aria-pressed={appearance === value}
                title={label}
                onClick={() => setAppearance(value)}
                className={`flex size-8 items-center justify-center rounded-full transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus ${appearance === value ? "bg-surface text-foreground shadow-sm" : "text-foreground-secondary hover:text-foreground"}`}
              >
                <Icon aria-hidden="true" className="size-4" />
              </button>
            ))}
          </div>
        </div>
      </header>

      <div className={`mx-auto grid min-h-[calc(100vh-64px)] max-w-[1920px] grid-cols-1 ${sidebarCollapsed ? "lg:grid-cols-[72px_minmax(0,1fr)] 2xl:grid-cols-[72px_minmax(0,1fr)_224px]" : "lg:grid-cols-[264px_minmax(0,1fr)] 2xl:grid-cols-[264px_minmax(0,1fr)_224px]"}`}>
        <aside className={`sticky top-16 hidden h-[calc(100vh-64px)] overflow-y-auto border-r border-border bg-background lg:block ${sidebarCollapsed ? "w-[72px]" : "w-[264px]"}`}>
          {renderSidebar(sidebarCollapsed)}
        </aside>

        {mobileOpen && (
          <div className="fixed inset-0 top-16 z-50 lg:hidden">
            <button
              type="button"
              aria-label="Close navigation"
              onClick={() => setMobileOpen(false)}
              className="absolute inset-0 bg-black/30"
            />
            <aside
              id="mobile-navigation-drawer"
              aria-label="Mobile navigation"
              className="absolute inset-y-0 left-0 flex w-[min(88vw,340px)] flex-col overflow-y-auto border-r border-border bg-background shadow-xl"
            >
              {renderSidebar(false, false)}
            </aside>
          </div>
        )}

        <main id="main-content" className="min-w-0 px-5 py-7 sm:px-7 sm:py-8 lg:px-9 xl:px-10">
          <div className="mx-auto w-full max-w-[1280px]">
            <div className="mb-6 flex items-center gap-2 text-xs text-foreground-tertiary">
              <span>Vikram Design System</span>
              <ChevronRight aria-hidden="true" className="size-3.5" />
              <span className="font-medium text-foreground-secondary">{activeSection.label}</span>
              {detailPath && <><ChevronRight aria-hidden="true" className="size-3.5" /><span className="truncate">{detailPath.replace(/-/g, " ")}</span></>}
            </div>
            <Outlet />
          </div>
        </main>

        {showRightRail && (
          <aside className="hidden border-l border-border bg-background 2xl:block">
            <div className="sticky top-16 px-4 py-7">
              <p className="mb-3 text-[11px] font-semibold uppercase tracking-[0.12em] text-foreground-tertiary">
                {showOnThisPage ? "On this page" : "Related pages"}
              </p>
              {showOnThisPage ? (
                <nav aria-label="On this page" className="space-y-1 text-xs">
                  <a href="#component-overview" className="block rounded-lg px-3 py-2 font-medium text-foreground hover:bg-surface-muted">Overview</a>
                  <a href="#interactive-example" className="block rounded-lg px-3 py-2 text-foreground-secondary hover:bg-surface-muted hover:text-foreground">Examples</a>
                  <a href="#usage-guidance" className="block rounded-lg px-3 py-2 text-foreground-secondary hover:bg-surface-muted hover:text-foreground">Usage & accessibility</a>
                  <a href="#implementation-notes" className="block rounded-lg px-3 py-2 text-foreground-secondary hover:bg-surface-muted hover:text-foreground">Implementation & API</a>
                </nav>
              ) : (
                <nav aria-label="Related pages" className="space-y-1 text-xs">
                  {activeGroup?.items.map((item) => (
                    <NavLink
                      key={item.id}
                      to={`${isPatterns ? "/patterns/" : isTemplates ? "/templates/" : "/sections/"}${item.id}`}
                      className={({ isActive }) => `block rounded-lg px-3 py-2 transition-colors ${isActive ? "bg-secondary font-medium text-secondary-foreground" : "text-foreground-secondary hover:bg-surface-muted hover:text-foreground"}`}
                    >
                      {item.label}
                    </NavLink>
                  ))}
                </nav>
              )}
            </div>
          </aside>
        )}
      </div>
    </div>
  );
}
