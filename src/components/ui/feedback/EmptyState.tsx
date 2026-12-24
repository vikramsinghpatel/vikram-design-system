import type { ReactNode } from "react";
import { cn } from "../../../lib/cn";
export type EmptyStateProps = { icon?: string; title: string; description?: string; action?: ReactNode; className?: string };
export function EmptyState({ icon = "inbox", title, description, action, className }: EmptyStateProps) {
  return <div className={cn("flex min-h-48 flex-col items-center justify-center rounded-xl border border-dashed border-border bg-surface px-6 py-8 text-center", className)}>
    <span aria-hidden="true" className="material-symbols-rounded mb-3 text-3xl text-foreground-tertiary">{icon}</span>
    <h3 className="text-sm font-semibold text-foreground">{title}</h3>
    {description && <p className="mt-1.5 max-w-sm text-xs leading-5 text-foreground-secondary">{description}</p>}
    {action && <div className="mt-4">{action}</div>}
  </div>;
}
