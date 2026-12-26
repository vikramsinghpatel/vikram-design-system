import type { ReactNode } from "react";
import { cn } from "../../../lib/cn";

export type CalloutTone = "info" | "success" | "warning" | "danger" | "neutral";
export type CalloutProps = {
  title?: ReactNode;
  children: ReactNode;
  tone?: CalloutTone;
  icon?: ReactNode;
  actions?: ReactNode;
  className?: string;
};

const tones: Record<CalloutTone, string> = {
  info: "border-[var(--vds-m3-color-primary)]/30 bg-[var(--vds-m3-color-primary-container)]/35",
  success: "border-success/25 bg-success/5",
  warning: "border-warning/25 bg-warning/5",
  danger: "border-[color-mix(in_srgb,var(--vds-m3-color-error)_25%,transparent)] bg-[color-mix(in_srgb,var(--vds-m3-color-error)_5%,transparent)]",
  neutral: "border-[var(--vds-m3-color-outline-variant)] bg-[var(--vds-m3-color-surface-container)]",
};

export function Callout({ title, children, tone = "info", icon, actions, className }: CalloutProps) {
  return (
    <aside className={cn("flex min-w-0 gap-3 rounded-xl border p-4", tones[tone], className)}>
      {icon && <span aria-hidden="true" className="mt-0.5 shrink-0">{icon}</span>}
      <div className="min-w-0 flex-1">
        {title && <h2 className="text-sm font-semibold text-[var(--vds-m3-color-on-surface)]">{title}</h2>}
        <div className={cn("text-sm leading-6 text-[var(--vds-m3-color-on-surface)]", title && "mt-1")}>{children}</div>
        {actions && <div className="mt-3 flex flex-wrap items-center gap-2">{actions}</div>}
      </div>
    </aside>
  );
}
