import type { ReactNode } from "react";
import {
  AlertCircle,
  CalendarDays,
  FileText,
  FolderOpen,
  Inbox,
  Image,
  Mail,
  Package,
  Search,
  ShoppingBag,
  Users,
  WifiOff,
  type LucideIcon,
} from "lucide-react";
import { cn } from "../../../lib/cn";

export type EmptyStateProps = {
  icon?: string | ReactNode;
  title: string;
  description?: string;
  action?: ReactNode;
  className?: string;
};

const icons: Record<string, LucideIcon> = {
  inbox: Inbox,
  search: Search,
  folder: FolderOpen,
  folder_open: FolderOpen,
  package: Package,
  inventory_2: Package,
  users: Users,
  group: Users,
  file: FileText,
  description: FileText,
  calendar: CalendarDays,
  event: CalendarDays,
  error: AlertCircle,
  error_outline: AlertCircle,
  shopping_bag: ShoppingBag,
  mail: Mail,
  image: Image,
  wifi_off: WifiOff,
};

export function EmptyState({ icon = "inbox", title, description, action, className }: EmptyStateProps) {
  const Icon = typeof icon === "string" ? icons[icon] ?? Inbox : null;

  return (
    <div className={cn("flex min-h-48 flex-col items-center justify-center rounded-[var(--vds-m3-shape-large)] border border-dashed border-[var(--vds-m3-color-outline-variant)] bg-[var(--vds-m3-color-surface-container-low)] px-6 py-8 text-center", className)}>
      <span aria-hidden="true" className="mb-3 inline-flex text-[var(--vds-m3-color-on-surface-variant)]">
        {Icon ? <Icon className="size-8" strokeWidth={1.6} /> : icon}
      </span>
      <h3 className="text-sm font-semibold text-[var(--vds-m3-color-on-surface)]">{title}</h3>
      {description && <p className="mt-1.5 max-w-sm text-sm leading-6 text-[var(--vds-m3-color-on-surface-variant)]">{description}</p>}
      {action && <div className="mt-4">{action}</div>}
    </div>
  );
}
