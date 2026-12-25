import { useId, useState, type ReactNode } from "react";
import { ChevronDown } from "lucide-react";
import { cn } from "../../../lib/cn";

export type AccordionItem = { id?: string; title: string; content: ReactNode; supportingText?: string; disabled?: boolean };
export type AccordionProps = { items: AccordionItem[]; type?: "single" | "multiple"; value?: string[]; defaultValue?: string[]; onValueChange?: (value: string[]) => void; collapsible?: boolean; className?: string };

export function Accordion({ items, type = "single", value, defaultValue = [], onValueChange, collapsible = true, className }: AccordionProps) {
  const baseId = useId();
  const [internalValue, setInternalValue] = useState(defaultValue);
  const expanded = value ?? internalValue;
  const toggle = (itemId: string) => {
    const isOpen = expanded.includes(itemId);
    if (isOpen && type === "single" && !collapsible) return;
    const next = type === "single" ? (isOpen ? [] : [itemId]) : (isOpen ? expanded.filter((id) => id !== itemId) : [...expanded, itemId]);
    if (value === undefined) setInternalValue(next);
    onValueChange?.(next);
  };
  return <div className={cn("overflow-hidden rounded-[var(--vds-m3-shape-large)] border border-[var(--vds-m3-color-outline-variant)] bg-[var(--vds-m3-color-surface)]", className)}>
    {items.map((item, index) => {
      const itemId = item.id ?? `item-${index}`;
      const triggerId = `${baseId}-trigger-${index}`;
      const panelId = `${baseId}-panel-${index}`;
      const isOpen = expanded.includes(itemId);
      return <section key={itemId} className={cn(index > 0 && "border-t border-[var(--vds-m3-color-outline-variant)]")}>
        <h3><button id={triggerId} type="button" aria-expanded={isOpen} aria-controls={panelId} disabled={item.disabled} onClick={() => toggle(itemId)}
          className="flex min-h-14 w-full items-center justify-between gap-4 px-4 py-3 text-left text-sm font-medium text-[var(--vds-m3-color-on-surface)] transition-colors hover:bg-[var(--vds-m3-color-surface-container-low)] focus-visible:relative focus-visible:z-10 focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-[var(--vds-m3-color-primary)] disabled:cursor-not-allowed disabled:opacity-45">
          <span className="min-w-0"><span className="block">{item.title}</span>{item.supportingText && <span className="mt-0.5 block text-xs font-normal text-[var(--vds-m3-color-on-surface-variant)]">{item.supportingText}</span>}</span>
          <ChevronDown aria-hidden="true" size={18} className={cn("shrink-0 text-[var(--vds-m3-color-on-surface-variant)] transition-transform", isOpen && "rotate-180", "motion-reduce:transition-none")} />
        </button></h3>
        <div id={panelId} role="region" aria-labelledby={triggerId} hidden={!isOpen} className="px-4 pb-4 text-sm leading-6 text-[var(--vds-m3-color-on-surface-variant)]">{item.content}</div>
      </section>;
    })}
  </div>;
}
