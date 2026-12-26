import type { ReactNode } from "react";
import { cn } from "../../../lib/cn";

export type StatCardProps = {
  label: string;
  value: ReactNode;
  change?: ReactNode;
  trend?: "positive" | "negative" | "neutral";
  description?: ReactNode;
  icon?: ReactNode;
  className?: string;
};

export function StatCard({ label, value, change, trend = "neutral", description, icon, className }: StatCardProps) {
  return (
    <section aria-label={label} className={cn("min-w-0 rounded-xl border border-[var(--vds-m3-color-outline-variant)] bg-[var(--vds-m3-color-surface)] p-4 sm:p-5", className)}>
      <div className="flex items-start justify-between gap-3">
        <p className="text-sm font-medium text-[var(--vds-m3-color-on-surface-variant)]">{label}</p>
        {icon && <span aria-hidden="true" className="shrink-0 text-[var(--vds-m3-color-on-surface-variant)]">{icon}</span>}
      </div>
      <div className="mt-3 flex flex-wrap items-baseline gap-x-2 gap-y-1">
        <p className="text-2xl font-semibold tracking-tight tabular-nums text-[var(--vds-m3-color-on-surface)]">{value}</p>
        {change != null && <span className={cn("text-xs font-medium", trend === "positive" ? "text-success" : trend === "negative" ? "text-[var(--vds-m3-color-error)]" : "text-[var(--vds-m3-color-on-surface-variant)]")}>{change}</span>}
      </div>
      {description && <p className="mt-1.5 text-xs text-[var(--vds-m3-color-on-surface-variant)]">{description}</p>}
    </section>
  );
}
