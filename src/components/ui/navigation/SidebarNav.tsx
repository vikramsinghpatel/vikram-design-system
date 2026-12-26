import type { ReactNode } from "react";
import { cn } from "../../../lib/cn";

export type SidebarNavItem = {
  id: string;
  label: string;
  href: string;
  icon?: ReactNode;
  badge?: ReactNode;
  current?: boolean;
  disabled?: boolean;
};
export type SidebarNavGroup = { label?: string; items: SidebarNavItem[] };
export type SidebarNavProps = {
  groups: SidebarNavGroup[];
  label?: string;
  collapsed?: boolean;
  className?: string;
};

export function SidebarNav({ groups, label = "Sidebar navigation", collapsed = false, className }: SidebarNavProps) {
  return (
    <nav aria-label={label} className={cn("space-y-5", className)}>
      {groups.map((group, groupIndex) => (
        <div key={group.label ?? groupIndex}>
          {group.label && !collapsed && <h2 className="mb-2 px-3 text-xs font-semibold uppercase tracking-wide text-[var(--vds-m3-color-on-surface-variant)]">{group.label}</h2>}
          <ul className="space-y-1">
            {group.items.map((item) => (
              <li key={item.id}>
                <a href={item.disabled ? undefined : item.href} aria-current={item.current ? "page" : undefined}
                  aria-disabled={item.disabled || undefined} aria-label={collapsed ? item.label : undefined} title={collapsed ? item.label : undefined}
                  tabIndex={item.disabled ? -1 : undefined}
                  className={cn("flex min-h-11 items-center gap-3 rounded-full px-3 text-sm font-medium focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--vds-m3-color-primary)]",
                    item.current ? "bg-[var(--vds-m3-color-secondary-container)] text-[var(--vds-m3-color-on-secondary-container)]" : "text-[var(--vds-m3-color-on-surface-variant)] hover:bg-[var(--vds-m3-color-surface-container)]",
                    collapsed && "justify-center", item.disabled && "pointer-events-none opacity-40")}>
                  {item.icon && <span aria-hidden="true" className="shrink-0">{item.icon}</span>}
                  {!collapsed && <><span className="min-w-0 flex-1 truncate">{item.label}</span>{item.badge && <span className="shrink-0">{item.badge}</span>}</>}
                </a>
              </li>
            ))}
          </ul>
        </div>
      ))}
    </nav>
  );
}
