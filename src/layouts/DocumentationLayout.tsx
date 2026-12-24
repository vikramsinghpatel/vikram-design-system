import { useEffect, useMemo, useRef, useState } from "react";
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
  templateGroups,
  marketingSectionGroups,
} from "../config/navigation";
import { patternDefinitions } from "../patterns/catalog";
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
  const [mobileOpen, setMobileOpen] = useState(false);
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);
  const mobileTriggerRef = useRef<HTMLButtonElement>(null);
  const mobileDrawerRef = useRef<HTMLElement>(null);

  const pathname = location.pathname;
  const isComponents = pathname.startsWith("/components");
  const detailPath = pathname.split("/")[2];
  const showOnThisPage = isComponents && pathname !== "/components";
  const showRightRail = showOnThisPage;
  const activeSection = getActiveSection(pathname);

  useEffect(() => {
    setMobileOpen(false);
  }, [pathname]);

  useEffect(() => {
    if (!mobileOpen) return;
    const previousFocus = document.activeElement instanceof HTMLElement ? document.activeElement : mobileTriggerRef.current;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const getFocusable = (): HTMLElement[] => Array.from(
      mobileDrawerRef.current?.querySelectorAll<HTMLElement>(
        'a[href], button:not([disabled]), select:not([disabled]), input:not([disabled]), [tabindex]:not([tabindex="-1"])',
      ) ?? [],
    ).filter((element) => element.getClientRects().length > 0);
    requestAnimationFrame(() => (getFocusable()[0] ?? mobileDrawerRef.current)?.focus());
    const handleDrawerKeys = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        event.preventDefault();
        setMobileOpen(false);
        return;
      }
      if (event.key !== "Tab") return;
      const focusable = getFocusable();
      if (!focusable.length) {
        event.preventDefault();
        mobileDrawerRef.current?.focus();
        return;
      }
      const first = focusable[0];
      const last = focusable[focusable.length - 1];
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    };
    window.addEventListener("keydown", handleDrawerKeys);
    return () => {
      window.removeEventListener("keydown", handleDrawerKeys);
      document.body.style.overflow = previousOverflow;
      if (previousFocus?.isConnected) previousFocus.focus();
    };
  }, [mobileOpen]);

  const searchItems = useMemo(() => {
    const componentInfo: Record<string, { description: string; keywords: string[] }> = {
      button: { description: "Trigger an action or submit a decision.", keywords: ["action", "submit", "cta"] },
      "icon-button": { description: "Compact icon-only action with an accessible name.", keywords: ["icon", "toolbar", "action"] },
      "dropdown-menu": { description: "Show a contextual list of actions.", keywords: ["menu", "overflow", "more"] },
      input: { description: "Collect a single-line value.", keywords: ["text field", "form"] },
      textarea: { description: "Collect longer multi-line text.", keywords: ["form", "field"] },
      select: { description: "Choose one value from a short option list.", keywords: ["dropdown", "form"] },
      combobox: { description: "Search and choose one option.", keywords: ["autocomplete", "typeahead"] },
      "multi-select": { description: "Search and choose multiple options.", keywords: ["tags", "chips"] },
      checkbox: { description: "Choose independent options.", keywords: ["form", "selection"] },
      "radio-group": { description: "Choose one option from a visible set.", keywords: ["form", "selection"] },
      switch: { description: "Turn an immediate setting on or off.", keywords: ["toggle", "settings"] },
      "date-picker": { description: "Choose a calendar date.", keywords: ["calendar", "form"] },
      "date-range-picker": { description: "Choose a start and end date.", keywords: ["calendar", "filter"] },
      "time-picker": { description: "Choose a time of day.", keywords: ["clock", "form"] },
      slider: { description: "Choose a numeric value in a range.", keywords: ["range", "input"] },
      "search-input": { description: "Search a collection of content.", keywords: ["find", "query", "filter"] },
      "file-upload": { description: "Select files and communicate accepted formats.", keywords: ["attachment", "import"] },
      "toggle-group": { description: "Switch between a small set of modes.", keywords: ["segmented control", "view"] },
      badge: { description: "Show compact status or category metadata.", keywords: ["tag", "label", "status"] },
      alert: { description: "Communicate important system feedback.", keywords: ["message", "notification"] },
      toast: { description: "Show brief feedback after an action.", keywords: ["snackbar", "notification"] },
      tooltip: { description: "Reveal supplementary information on hover or focus.", keywords: ["hint", "help"] },
      avatar: { description: "Represent a person or entity.", keywords: ["profile", "user"] },
      "avatar-group": { description: "Represent a collection of people.", keywords: ["team", "users"] },
      table: { description: "Present structured records in rows and columns.", keywords: ["grid", "records", "data"] },
      pagination: { description: "Navigate a multi-page result set.", keywords: ["pages", "next", "previous"] },
      card: { description: "Group related content and actions.", keywords: ["container", "surface"] },
      separator: { description: "Visually separate related content.", keywords: ["divider", "line"] },
      tabs: { description: "Switch between related content panels.", keywords: ["navigation", "tab bar"] },
      accordion: { description: "Expand and collapse related content.", keywords: ["disclosure", "collapse"] },
      breadcrumbs: { description: "Show the current location in a hierarchy.", keywords: ["navigation", "location"] },
      "command-palette": { description: "Search and navigate with the keyboard.", keywords: ["quick navigation", "shortcut", "⌘k", "ctrl k"] },
      "empty-state": { description: "Explain an empty context and the next useful action.", keywords: ["no results", "zero data"] },
      dialog: { description: "Present a focused task or decision.", keywords: ["modal", "popup"] },
      "alert-dialog": { description: "Confirm a consequential action.", keywords: ["confirmation", "delete"] },
      drawer: { description: "Show contextual content beside the current page.", keywords: ["side panel", "sheet"] },
      skeleton: { description: "Represent content while it loads.", keywords: ["loading", "placeholder"] },
      spinner: { description: "Communicate an active loading state.", keywords: ["loading", "wait"] },
      progress: { description: "Show task completion.", keywords: ["loading", "status"] },
    };
    const templateDescriptions: Record<string, string> = {
      login: "Sign in to an existing account.",
      register: "Create an account.",
      "otp-verification": "Verify identity with a one-time code.",
      "forgot-password": "Start a secure password recovery.",
      "reset-password": "Set a new account password.",
      "email-verification": "Confirm an email address.",
      "mfa-challenge": "Complete a second-factor sign-in challenge.",
      "invite-acceptance": "Accept a workspace invitation.",
    };
    const sectionDescriptions: Record<string, string> = {
      "marketing-hero": "Introduce a product promise and primary action.",
      "product-hero-split": "Pair product messaging with an interface preview.",
      "ecosystem-grid": "Explain how related products work together.",
      "feature-story": "Tell the story of a product capability.",
      "capability-grid": "Summarise platform capabilities.",
      "pricing-plans": "Compare plans and included capabilities.",
      "security-trust": "Explain product safeguards and trust.",
      "logo-cloud": "Show customer or partner identities.",
      "feature-grid": "Present product benefits.",
      "testimonial-section": "Share a customer quote.",
      "faq-section": "Answer common questions.",
      "cta-band": "Present a focused conversion action.",
      "contact-form": "Collect an enquiry.",
      "multi-column-footer": "Provide grouped utility and legal links.",
    };
    return [
      ...primaryNavigation.map((item) => ({
        label: item.label,
        description: item.key === "get-started" ? "System overview and library entry points." : "Browse the " + item.label.toLowerCase() + " library.",
        keywords: ["library", "browse", item.key],
        group: "Explore",
        to: item.to,
      })),
      ...documentationNavigation.filter((item) => item.to !== "/").map((item) => ({
        label: item.label,
        description: "System documentation and guidance.",
        keywords: ["docs", "documentation", "reference"],
        group: "Resources",
        to: item.to,
      })),
      ...componentGroups.flatMap((group) => group.items.map((item) => ({
        label: item.label,
        description: componentInfo[item.id]?.description ?? "Reusable interface building block.",
        keywords: [...(componentInfo[item.id]?.keywords ?? []), group.label],
        group: "Components · " + group.label,
        to: "/components/" + item.id,
      }))),
      ...patternDefinitions.map((item) => ({
        label: item.label,
        description: item.purpose,
        keywords: [item.group, item.boundary, "workflow", "product pattern"],
        group: "Patterns · " + item.group,
        to: "/patterns/" + item.id,
      })),
      ...templateGroups.flatMap((group) => group.items.map((item) => ({
        label: item.label,
        description: templateDescriptions[item.id] ?? "Complete page-level experience.",
        keywords: ["page", "journey", group.label],
        group: "Templates · " + group.label,
        to: "/templates/" + item.id,
      }))),
      ...marketingSectionGroups.flatMap((group) => group.items.map((item) => ({
        label: item.label,
        description: sectionDescriptions[item.id] ?? "Composable marketing page section.",
        keywords: ["website", "landing page", "content block", group.label],
        group: "Marketing · " + group.label,
        to: "/sections/" + item.id,
      }))),
    ];
  }, []);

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
          ref={mobileTriggerRef}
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
              ref={mobileDrawerRef}
              id="mobile-navigation-drawer"
              aria-label="Mobile navigation"
              tabIndex={-1}
              className="absolute inset-y-0 left-0 flex w-[min(88vw,340px)] flex-col overflow-y-auto border-r border-border bg-background shadow-xl focus:outline-none"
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
              <p className="mb-3 text-[11px] font-semibold uppercase tracking-[0.12em] text-foreground-tertiary">On this page</p>
              <nav aria-label="On this page" className="space-y-1 text-xs">
                <a href="#component-overview" className="block rounded-lg px-3 py-2 font-medium text-foreground hover:bg-surface-muted">Overview</a>
                <a href="#interactive-example" className="block rounded-lg px-3 py-2 text-foreground-secondary hover:bg-surface-muted hover:text-foreground">Examples</a>
                <a href="#usage-guidance" className="block rounded-lg px-3 py-2 text-foreground-secondary hover:bg-surface-muted hover:text-foreground">Usage & accessibility</a>
                <a href="#implementation-notes" className="block rounded-lg px-3 py-2 text-foreground-secondary hover:bg-surface-muted hover:text-foreground">Implementation & API</a>
              </nav>
            </div>
          </aside>
        )}
      </div>
    </div>
  );
}
