import type { ReactNode } from "react";
import { cn } from "../../../lib/cn";

export type PageHeaderProps = {
  title: ReactNode;
  description?: ReactNode;
  eyebrow?: ReactNode;
  actions?: ReactNode;
  breadcrumbs?: ReactNode;
  className?: string;
  titleId?: string;
};

export function PageHeader({ title, description, eyebrow, actions, breadcrumbs, className, titleId }: PageHeaderProps) {
  return (
    <header className={cn("min-w-0 space-y-3", className)}>
      {breadcrumbs && <nav aria-label="Breadcrumb">{breadcrumbs}</nav>}
      <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
        <div className="min-w-0 space-y-1.5">
          {eyebrow && <p className="text-xs font-semibold uppercase tracking-wide text-[var(--vds-m3-color-on-surface-variant)]">{eyebrow}</p>}
          <h1 id={titleId} className="text-2xl font-semibold tracking-tight text-[var(--vds-m3-color-on-surface)] sm:text-3xl">{title}</h1>
          {description && <p className="max-w-2xl text-sm leading-6 text-[var(--vds-m3-color-on-surface-variant)]">{description}</p>}
        </div>
        {actions && <div className="flex shrink-0 flex-wrap items-center gap-2">{actions}</div>}
      </div>
    </header>
  );
}
