import { useId, type ReactNode } from "react";
import { ChevronDown } from "lucide-react";

export type AccordionItem = {
  id?: string;
  title: string;
  content: ReactNode;
};

export type AccordionProps = { items: AccordionItem[] };

export function Accordion({ items }: AccordionProps) {
  const baseId = useId();

  return (
    <div className="divide-y divide-[var(--vds-m3-color-outline-variant)] rounded-lg border border-[var(--vds-m3-color-outline-variant)]">
      {items.map((item, index) => {
        const itemId = `${baseId}-item-${index}`;
        const panelId = `${itemId}-panel`;

        return (
          <details key={`${item.id ?? "accordion-item"}-${index}`} className="group px-4">
            <summary
              id={`${itemId}-trigger`}
              aria-controls={panelId}
              className="flex cursor-pointer list-none items-center justify-between gap-3 rounded-sm py-3 text-sm font-medium focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--vds-m3-color-primary)] [&::-webkit-details-marker]:hidden"
            >
              {item.title}
              <ChevronDown aria-hidden="true" size={16} className="shrink-0 text-[var(--vds-m3-color-on-surface-variant)] transition-transform group-open:rotate-180 motion-reduce:transition-none" />
            </summary>
            <div
              id={panelId}
              role="region"
              aria-labelledby={`${itemId}-trigger`}
              className="pb-4 text-sm leading-6 text-[var(--vds-m3-color-on-surface-variant)]"
            >
              {item.content}
            </div>
          </details>
        );
      })}
    </div>
  );
}
