import type { ReactNode } from "react";

export type AccordionItem = {
  id?: string;
  title: string;
  content: ReactNode;
};

export type AccordionProps = { items: AccordionItem[] };

export function Accordion({ items }: AccordionProps) {
  return (
    <div className="divide-y divide-border rounded-lg border border-border">
      {items.map((item, index) => (
        <details key={item.id ?? index} className="group px-4">
          <summary className="flex cursor-pointer list-none items-center justify-between gap-3 py-3 text-xs font-medium focus-visible:outline-2 focus-visible:outline-focus [&::-webkit-details-marker]:hidden">
            {item.title}
            <span aria-hidden="true" className="material-symbols-rounded text-base transition-transform group-open:rotate-180">expand_more</span>
          </summary>
          <div className="pb-4 text-xs leading-5 text-foreground-secondary">{item.content}</div>
        </details>
      ))}
    </div>
  );
}
