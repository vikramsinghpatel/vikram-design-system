import type { HTMLAttributes, ReactNode } from "react";
import { cn } from "../../lib/cn";

type CardProps = HTMLAttributes<HTMLDivElement> & { variant?: "default" | "subtle" | "elevated"; padding?: "sm" | "md" | "lg" };
export function Card({ variant = "default", padding = "md", className, ...props }: CardProps) {
  return <div className={cn("rounded-xl border border-border", variant === "default" && "bg-surface", variant === "subtle" && "bg-surface-muted", variant === "elevated" && "bg-surface shadow-[var(--elevation-raised)]", padding === "sm" && "p-3", padding === "md" && "p-4", padding === "lg" && "p-6", className)} {...props} />;
}

type SeparatorProps = HTMLAttributes<HTMLHRElement> & { orientation?: "horizontal" | "vertical" };
export function Separator({ orientation = "horizontal", className, ...props }: SeparatorProps) {
  return <hr aria-orientation={orientation} className={cn("shrink-0 border-0 bg-border", orientation === "horizontal" ? "h-px w-full" : "h-full w-px self-stretch", className)} {...props} />;
}

export function EmptyState({ icon = "inbox", title, description, action, className }: { icon?: string; title: string; description?: string; action?: ReactNode; className?: string }) {
  return <div className={cn("flex min-h-48 flex-col items-center justify-center rounded-xl border border-dashed border-border bg-surface px-6 py-8 text-center", className)}>
    <span aria-hidden="true" className="material-symbols-rounded mb-3 text-3xl text-foreground-tertiary">{icon}</span>
    <h3 className="text-sm font-semibold text-foreground">{title}</h3>
    {description && <p className="mt-1.5 max-w-sm text-xs leading-5 text-foreground-secondary">{description}</p>}
    {action && <div className="mt-4">{action}</div>}
  </div>;
}

export function Spinner({ size = "md", label = "Loading", className }: { size?: "sm" | "md" | "lg"; label?: string; className?: string }) {
  const sizes = { sm: "size-4 border-2", md: "size-5 border-2", lg: "size-7 border-[3px]" };
  return <span role="status" aria-label={label} className={cn("inline-block animate-spin rounded-full border-current border-r-transparent motion-reduce:animate-none", sizes[size], className)} />;
}

export function Progress({ value, max = 100, label, showValue = true, className }: { value: number; max?: number; label?: string; showValue?: boolean; className?: string }) {
  const safeMax = max > 0 ? max : 100;
  const safeValue = Math.min(safeMax, Math.max(0, value));
  const percent = (safeValue / safeMax) * 100;
  return <div className={cn("w-full", className)}>
    {(label || showValue) && <div className="mb-2 flex items-center justify-between gap-3 text-xs"><span className="font-medium text-foreground">{label}</span>{showValue && <span className="tabular-nums text-foreground-secondary">{Math.round(percent)}%</span>}</div>}
    <div role="progressbar" aria-label={label || "Progress"} aria-valuemin={0} aria-valuemax={safeMax} aria-valuenow={safeValue} className="h-2 overflow-hidden rounded-full bg-surface-subtle">
      <div className="h-full rounded-full bg-primary transition-[width] duration-200 motion-reduce:transition-none" style={{ width: percent + "%" }} />
    </div>
  </div>;
}
