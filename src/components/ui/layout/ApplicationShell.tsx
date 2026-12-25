import { useEffect, useId, useRef, useState, type ReactNode } from "react";
import { Menu, PanelLeftClose, PanelLeftOpen, X } from "lucide-react";

export type ShellNavItem = {
  id: string;
  label: string;
  href: string;
  icon?: ReactNode;
  current?: boolean;
};
export type ShellNavGroup = { label?: string; items: ShellNavItem[] };
export type ApplicationShellProps = {
  brand: ReactNode;
  navigation: ShellNavGroup[];
  children: ReactNode;
  headerActions?: ReactNode;
  footer?: ReactNode;
  variant?: "sidebar" | "topbar" | "minimal";
  collapsible?: boolean;
};

function Navigation({ groups, collapsed = false, horizontal = false, onNavigate }: {
  groups: ShellNavGroup[];
  collapsed?: boolean;
  horizontal?: boolean;
  onNavigate?: () => void;
}) {
  return <nav aria-label="Main navigation" className={horizontal ? "flex items-center gap-4" : "space-y-4"}>
    {groups.map((group, index) => <div key={group.label ?? index}>
      {group.label && !collapsed && !horizontal && <p className="px-3 pb-1 text-xs font-medium text-foreground-secondary">{group.label}</p>}
      <ul className={horizontal ? "flex items-center gap-1" : "space-y-1"}>
        {group.items.map((item) => <li key={item.id}>
          <a href={item.href} aria-current={item.current ? "page" : undefined}
            aria-label={collapsed ? item.label : undefined} title={collapsed ? item.label : undefined}
            onClick={onNavigate}
            className={`flex min-h-11 items-center gap-3 rounded-full px-4 text-sm font-medium focus-visible:outline-2 focus-visible:outline-focus ${item.current ? "bg-secondary text-secondary-foreground" : "text-foreground-secondary hover:bg-surface-muted"} ${collapsed ? "justify-center" : ""}`}>
            {item.icon && <span aria-hidden="true" className="shrink-0">{item.icon}</span>}
            {(!collapsed || !item.icon) && <span>{item.label}</span>}
          </a>
        </li>)}
      </ul>
    </div>)}
  </nav>;
}

/** Router-independent application frame. Navigation uses native links. */
export function ApplicationShell({ brand, navigation, children, headerActions, footer, variant = "sidebar", collapsible = true }: ApplicationShellProps) {
  const [collapsed, setCollapsed] = useState(false);
  const [open, setOpen] = useState(false);
  const dialog = useRef<HTMLDialogElement>(null);
  const trigger = useRef<HTMLButtonElement>(null);
  const mainId = useId();
  const sidebar = variant === "sidebar";
  useEffect(() => {
    const element = dialog.current;
    if (!element) return;
    if (open && !element.open) element.showModal();
    if (!open && element.open) element.close();
  }, [open]);
  useEffect(() => {
    if (typeof window.matchMedia !== "function") return;
    const media = window.matchMedia("(min-width: 1024px)");
    const closeOnDesktop = () => { if (media.matches) setOpen(false); };
    media.addEventListener("change", closeOnDesktop);
    return () => media.removeEventListener("change", closeOnDesktop);
  }, []);
  return <div className="min-h-screen bg-background text-foreground">
    <a href={`#${mainId}`} className="sr-only focus:not-sr-only focus:absolute focus:z-50 focus:bg-surface focus:p-3">Skip to content</a>
    <header className="sticky top-0 z-30 border-b border-border bg-surface">
      <div className="flex min-h-16 items-center gap-3 px-4 lg:px-6">
        {variant !== "minimal" && <button ref={trigger} type="button" aria-label="Open navigation" aria-expanded={open}
          onClick={() => setOpen(true)} className="inline-flex size-11 items-center justify-center rounded-full hover:bg-surface-muted lg:hidden"><Menu size={20} /></button>}
        <div className="shrink-0">{brand}</div>
        {variant === "topbar" && <div className="hidden min-w-0 flex-1 overflow-x-auto lg:block">
          <Navigation groups={navigation} horizontal />
        </div>}
        <div className="ml-auto flex min-w-0 items-center gap-2">{headerActions}</div>
      </div>
    </header>
    <div className="flex min-h-[calc(100vh-4rem)]">
      {sidebar && <aside className={`hidden shrink-0 border-r border-border bg-surface lg:block ${collapsed ? "w-20" : "w-64"}`}>
        <div className="sticky top-16 max-h-[calc(100vh-4rem)] overflow-y-auto p-3">
          {collapsible && <button type="button" aria-label={collapsed ? "Expand sidebar" : "Collapse sidebar"} aria-expanded={!collapsed}
            onClick={() => setCollapsed(!collapsed)} className="mb-3 inline-flex size-11 items-center justify-center rounded-full hover:bg-surface-muted">
            {collapsed ? <PanelLeftOpen size={20} /> : <PanelLeftClose size={20} />}
          </button>}
          <Navigation groups={navigation} collapsed={collapsed} />
        </div>
      </aside>}
      <div className="flex min-w-0 flex-1 flex-col">
        <main id={mainId} tabIndex={-1} className="min-w-0 flex-1">{children}</main>
        {footer && <footer className="border-t border-border bg-surface">{footer}</footer>}
      </div>
    </div>
    {variant !== "minimal" && <dialog ref={dialog} aria-label="Main navigation"
      onClose={() => { setOpen(false); trigger.current?.focus(); }}
      onCancel={() => setOpen(false)}
      className="fixed inset-y-0 left-0 m-0 h-dvh max-h-none w-72 max-w-[90vw] border-0 bg-surface p-4 text-foreground backdrop:bg-black/40">
      <div className="mb-4 flex items-center justify-between">
        <span className="font-medium">Navigation</span>
        <button type="button" aria-label="Close navigation" onClick={() => setOpen(false)} className="inline-flex size-11 items-center justify-center rounded-full hover:bg-surface-muted"><X size={20} /></button>
      </div>
      <Navigation groups={navigation} onNavigate={() => setOpen(false)} />
    </dialog>}
  </div>;
}
