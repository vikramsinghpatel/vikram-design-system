import type { ReactNode } from "react";
import { cn } from "../../../lib/cn";

export type FilterBarProps = {
  children: ReactNode;
  label?: string;
  actions?: ReactNode;
  className?: string;
};

export function FilterBar({ children, label = "Filters", actions, className }: FilterBarProps) {
  return (
    <section aria-label={label} className={cn("flex min-w-0 flex-col gap-3 sm:flex-row sm:items-end sm:justify-between", className)}>
      <div className="flex min-w-0 flex-1 flex-wrap items-end gap-3">{children}</div>
      {actions && <div className="flex shrink-0 items-center gap-2">{actions}</div>}
    </section>
  );
}
