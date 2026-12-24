import { useId, useRef, type KeyboardEvent, type ReactNode } from "react";
import { cn } from "../../../lib/cn";

export function Tabs({
  tabs,
  value,
  onChange,
  ariaLabel = "Content sections",
  className,
}: {
  tabs: Array<{ label: string; value: string; content: ReactNode }>;
  value: string;
  onChange: (value: string) => void;
  ariaLabel?: string;
  className?: string;
}) {
  const refs = useRef<Array<HTMLButtonElement | null>>([]);
  const id = useId();

  if (tabs.length === 0) return null;

  const activeIndex = tabs.findIndex((tab) => tab.value === value);
  const activeValue = tabs[activeIndex]?.value;

  const handleKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
    if (!["ArrowRight", "ArrowLeft", "Home", "End"].includes(event.key)) return;
    event.preventDefault();
    const currentIndex = activeIndex >= 0 ? activeIndex : 0;
    const next = event.key === "Home"
      ? 0
      : event.key === "End"
        ? tabs.length - 1
        : (currentIndex + (event.key === "ArrowRight" ? 1 : tabs.length - 1)) % tabs.length;
    onChange(tabs[next].value);
    refs.current[next]?.focus();
  };

  return (
    <div className={className}>
      <div role="tablist" aria-label={ariaLabel} onKeyDown={handleKeyDown} className="flex gap-1 border-b border-border">
        {tabs.map((tab, index) => (
          <button
            ref={(node) => { refs.current[index] = node; }}
            key={tab.value}
            id={`${id}-tab-${index}`}
            type="button"
            role="tab"
            aria-selected={activeValue === tab.value}
            aria-controls={`${id}-panel-${index}`}
            tabIndex={activeValue === tab.value ? 0 : -1}
            onClick={() => onChange(tab.value)}
            className={cn(
              "border-b-2 px-3 py-2.5 text-xs font-medium focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-focus",
              activeValue === tab.value ? "border-primary text-foreground" : "border-transparent text-foreground-secondary hover:text-foreground",
            )}
          >
            {tab.label}
          </button>
        ))}
      </div>
      {tabs.map((tab, index) => (
        <div
          key={tab.value}
          id={`${id}-panel-${index}`}
          role="tabpanel"
          aria-labelledby={`${id}-tab-${index}`}
          hidden={activeValue !== tab.value}
          tabIndex={0}
          className="py-4 text-xs text-foreground-secondary focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus"
        >
          {tab.content}
        </div>
      ))}
    </div>
  );
}
