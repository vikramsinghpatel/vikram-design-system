import type { ButtonHTMLAttributes, ReactNode } from "react";
import { Check, X } from "lucide-react";
import { cn } from "../../../lib/cn";

export type ChipVariant = "assist" | "filter" | "input" | "suggestion";
export type ChipProps = Omit<ButtonHTMLAttributes<HTMLButtonElement>, "onChange"> & {
  variant?: ChipVariant;
  selected?: boolean;
  onSelectedChange?: (selected: boolean) => void;
  leadingIcon?: ReactNode;
  trailingIcon?: ReactNode;
  onRemove?: () => void;
};

export function Chip({ variant = "assist", selected = false, onSelectedChange, leadingIcon, trailingIcon, onRemove, children, className, onClick, ...props }: ChipProps) {
  const isSelectable = variant === "filter";
  const content = <>
    {leadingIcon && <span aria-hidden="true" className="shrink-0">{leadingIcon}</span>}
    {isSelectable && selected && !leadingIcon && <Check aria-hidden="true" size={16} className="shrink-0" />}
    <span className="min-w-0 truncate">{children}</span>
    {trailingIcon && <span aria-hidden="true" className="shrink-0">{trailingIcon}</span>}
  </>;
  const style = cn(
    "inline-flex min-h-8 max-w-full items-center justify-center gap-2 rounded-[var(--vds-m3-shape-small)] border px-3 text-sm font-medium transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--vds-m3-color-primary)] disabled:cursor-not-allowed disabled:opacity-45",
    selected ? "border-transparent bg-[var(--vds-m3-color-secondary-container)] text-[var(--vds-m3-color-on-secondary-container)]" : "border-[var(--vds-m3-color-outline)] bg-transparent text-[var(--vds-m3-color-on-surface-variant)] hover:bg-[var(--vds-m3-color-surface-container)]",
    variant === "suggestion" && "border-transparent bg-[var(--vds-m3-color-surface-container)]",
    className,
  );

  if (variant === "input" && onRemove) {
    return <span className="inline-flex min-h-8 max-w-full items-center gap-1 rounded-[var(--vds-m3-shape-small)] border border-[var(--vds-m3-color-outline)] bg-[var(--vds-m3-color-surface-container)] pl-3 pr-1 text-sm text-[var(--vds-m3-color-on-surface)]">
      <span className="min-w-0 truncate">{children}</span>
      <button type="button" aria-label={`Remove ${typeof children === "string" ? children : "item"}`} onClick={onRemove} className="inline-flex size-7 shrink-0 items-center justify-center rounded-full hover:bg-[var(--vds-m3-color-surface-container-high)] focus-visible:outline-2 focus-visible:outline-[var(--vds-m3-color-primary)]"><X aria-hidden="true" size={14} /></button>
    </span>;
  }

  return <button type="button" aria-pressed={isSelectable ? selected : undefined} className={style} onClick={(event) => { onClick?.(event); if (isSelectable) onSelectedChange?.(!selected); }} {...props}>{content}</button>;
}
