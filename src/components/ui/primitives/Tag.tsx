import type { ComponentPropsWithRef } from "react";
import { X } from "lucide-react";
import { cn } from "../../../lib/cn";
export type TagProps = ComponentPropsWithRef<"span"> & { onRemove?: () => void; removeLabel?: string };
export function Tag({ onRemove, removeLabel = "Remove tag", className, children, ...props }: TagProps) {
 return <span className={cn("inline-flex max-w-full items-center gap-1 rounded-full border border-[var(--vds-m3-color-outline-variant)] bg-[var(--vds-m3-color-surface-container)] py-1 pl-3 pr-2 text-sm text-[var(--vds-m3-color-on-surface)]", className)} {...props}>
  <span className="min-w-0 truncate">{children}</span>
  {onRemove && <button type="button" aria-label={removeLabel} onClick={onRemove} className="inline-flex size-7 shrink-0 items-center justify-center rounded-full hover:bg-[var(--vds-m3-color-surface-container-high)] focus-visible:outline-2 focus-visible:outline-[var(--vds-m3-color-primary)]"><X size={14} aria-hidden="true" /></button>}
 </span>;
}
