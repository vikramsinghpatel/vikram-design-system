import { useId, useRef, type KeyboardEvent, type ReactNode } from "react";
import { cn } from "../../../lib/cn";

export type TabItem = { label: string; value: string; content: ReactNode; disabled?: boolean };
export type TabsProps = { tabs: TabItem[]; value: string; onChange: (value: string) => void; ariaLabel?: string; className?: string };

export function Tabs({
  tabs,
  value,
  onChange,
  ariaLabel = "Content sections",
  className,
}: TabsProps) {
  const refs = useRef<Array<HTMLButtonElement | null>>([]);
  const id = useId();

  if (tabs.length === 0) return null;

  const enabledTabs = tabs
    .map((tab, index) => ({ tab, index }))
    .filter(({ tab }) => !tab.disabled);
  const selected = enabledTabs.find(({ tab }) => tab.value === value) ?? enabledTabs[0];
  const activeValue = selected?.tab.value;

  const handleKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
    if (!["ArrowRight", "ArrowLeft", "Home", "End"].includes(event.key) || enabledTabs.length === 0) return;

    const focusedTab = (event.target as HTMLElement).closest<HTMLButtonElement>('[role="tab"]');
    const focusedIndex = refs.current.indexOf(focusedTab);
    const currentPosition = enabledTabs.findIndex(({ index }) => index === focusedIndex);

    // Ignore bubbled or programmatic key events that did not originate from an enabled tab.
    if (currentPosition < 0) return;

    event.preventDefault();

    const nextPosition = event.key === "Home"
      ? 0
      : event.key === "End"
        ? enabledTabs.length - 1
        : (currentPosition + (event.key === "ArrowRight" ? 1 : enabledTabs.length - 1)) % enabledTabs.length;
    const next = enabledTabs[nextPosition];

    onChange(next.tab.value);
    refs.current[next.index]?.focus();
  };

  return (
    <div className={className}>
      <div
        role="tablist"
        aria-label={ariaLabel}
        aria-orientation="horizontal"
        onKeyDown={handleKeyDown}
        className="flex gap-1 border-b border-[var(--vds-m3-color-outline-variant)]"
      >
        {tabs.map((tab, index) => (
          <button
            ref={(node) => { refs.current[index] = node; }}
            key={tab.value}
            id={`${id}-tab-${index}`}
            type="button"
            role="tab"
            aria-selected={activeValue === tab.value}
            aria-controls={`${id}-panel-${index}`}
            tabIndex={!tab.disabled && activeValue === tab.value ? 0 : -1}
            disabled={tab.disabled}
            onClick={() => onChange(tab.value)}
            className={cn(
              "border-b-2 px-3 py-2.5 text-sm font-medium focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-[var(--vds-m3-color-primary)] disabled:cursor-not-allowed disabled:opacity-40",
              activeValue === tab.value ? "border-[var(--vds-m3-color-primary)] text-[var(--vds-m3-color-on-surface)]" : "border-transparent text-[var(--vds-m3-color-on-surface-variant)] hover:text-[var(--vds-m3-color-on-surface)]",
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
          className="py-4 text-sm text-[var(--vds-m3-color-on-surface-variant)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--vds-m3-color-primary)]"
        >
          {tab.content}
        </div>
      ))}
    </div>
  );
}
