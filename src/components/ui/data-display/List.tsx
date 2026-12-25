import type { ReactNode } from "react";
import { ChevronRight } from "lucide-react";
import { cn } from "../../../lib/cn";

export type ListItemData = {
  id: string;
  title: string;
  supportingText?: string;
  leading?: ReactNode;
  trailing?: ReactNode;
  overline?: string;
  onClick?: () => void;
  disabled?: boolean;
};
export type ListProps = {
  items: ListItemData[];
  density?: "comfortable" | "compact";
  dividers?: boolean;
  ariaLabel?: string;
  className?: string;
};

export function List({ items, density = "comfortable", dividers = true, ariaLabel, className }: ListProps) {
  return <ul aria-label={ariaLabel} className={cn("overflow-hidden rounded-[var(--vds-m3-shape-medium)] bg-[var(--vds-m3-color-surface)]", className)}>
    {items.map((item, index) => {
      const content = <>
        {item.leading && <span aria-hidden="true" className="flex size-10 shrink-0 items-center justify-center text-[var(--vds-m3-color-on-surface-variant)]">{item.leading}</span>}
        <span className="min-w-0 flex-1">
          {item.overline && <span className="block text-xs text-[var(--vds-m3-color-on-surface-variant)]">{item.overline}</span>}
          <span className="block truncate text-sm font-medium text-[var(--vds-m3-color-on-surface)]">{item.title}</span>
          {item.supportingText && <span className="mt-0.5 block text-xs leading-5 text-[var(--vds-m3-color-on-surface-variant)]">{item.supportingText}</span>}
        </span>
        {item.trailing && <span className="shrink-0 text-[var(--vds-m3-color-on-surface-variant)]">{item.trailing}</span>}
        {item.onClick && <ChevronRight aria-hidden="true" size={18} className="shrink-0 text-[var(--vds-m3-color-on-surface-variant)]" />}
      </>;
      return <li key={item.id} className={cn(dividers && index > 0 && "border-t border-[var(--vds-m3-color-outline-variant)]")}>
        {item.onClick ? <button type="button" disabled={item.disabled} onClick={item.onClick} className={cn("flex w-full items-center gap-3 px-4 text-left transition-colors hover:bg-[var(--vds-m3-color-surface-container-low)] focus-visible:relative focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-[var(--vds-m3-color-primary)] disabled:cursor-not-allowed disabled:opacity-45", density === "compact" ? "min-h-12 py-2" : "min-h-16 py-3")}>{content}</button>
          : <div className={cn("flex items-center gap-3 px-4", density === "compact" ? "min-h-12 py-2" : "min-h-16 py-3")}>{content}</div>}
      </li>;
    })}
  </ul>;
}
