import { useEffect, useId, useLayoutEffect, useMemo, useRef, useState, type KeyboardEvent } from "react";
import { CornerDownLeft, Search } from "lucide-react";
import { scrollWithinContainer } from "../../../lib/scrollWithinContainer";

export type CommandPaletteItem = {
  label: string;
  to?: string;
  group?: string;
  description?: string;
  keywords?: string[];
};

export type CommandPaletteProps = {
  items: readonly CommandPaletteItem[];
  onSelect: (item: CommandPaletteItem) => void;
  placeholder?: string;
  emptyMessage?: string;
  label?: string;
  enableShortcut?: boolean;
};

export function CommandPalette({
  items,
  onSelect,
  placeholder = "Search pages, components and patterns…",
  emptyMessage = "No matching results.",
  label = "Open command palette",
  enableShortcut = false,
}: CommandPaletteProps) {
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState("");
  const [activeIndex, setActiveIndex] = useState(0);
  const [shortcut, setShortcut] = useState("⌘ K");
  const dialogRef = useRef<HTMLDialogElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const openerRef = useRef<HTMLElement | null>(null);
  const triggerRef = useRef<HTMLButtonElement>(null);
  const optionRefs = useRef<Array<HTMLButtonElement | null>>([]);
  const resultsContainerRef = useRef<HTMLDivElement>(null);
  const listId = useId();
  const instructionsId = useId();

  const closePalette = () => {
    setOpen(false);
    setQuery("");
    setActiveIndex(0);
  };

  useLayoutEffect(() => {
    const isMac = /Mac|iPhone|iPad/.test(navigator.platform);
    setShortcut(isMac ? "⌘ K" : "Ctrl K");

    const handleShortcut = (event: globalThis.KeyboardEvent) => {
      if (event.isComposing || event.repeat) return;

      if (event.key === "Escape" && dialogRef.current?.open) {
        event.preventDefault();
        event.stopPropagation();
        closePalette();
        return;
      }

      const target = event.target;
      const isTyping = target instanceof HTMLElement && (target.isContentEditable || ["INPUT", "TEXTAREA", "SELECT"].includes(target.tagName));
      const isSearchShortcut = (event.metaKey || event.ctrlKey) && event.key.toLowerCase() === "k";
      const isQuickSearchShortcut = event.key === "/" && !isTyping && !event.metaKey && !event.ctrlKey && !event.altKey;
      if (isSearchShortcut || isQuickSearchShortcut) {
        event.preventDefault();
        event.stopPropagation();

        if (dialogRef.current?.open) {
          closePalette();
          return;
        }

        const activeElement = document.activeElement;
        openerRef.current = activeElement instanceof HTMLElement && activeElement !== document.body
          ? activeElement
          : triggerRef.current;
        setOpen(true);
      }
    };

    if (!enableShortcut) return;
    window.addEventListener("keydown", handleShortcut, true);
    return () => window.removeEventListener("keydown", handleShortcut, true);
  }, [enableShortcut]);

  useLayoutEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    if (open) {
      if (!dialog.open) dialog.showModal();
      const frame = requestAnimationFrame(() => inputRef.current?.focus({ preventScroll: true }));
      return () => cancelAnimationFrame(frame);
    }

    if (dialog.open) {
      dialog.close();
      const opener = openerRef.current;
      const fallback = triggerRef.current;
      requestAnimationFrame(() => {
        (opener?.isConnected ? opener : fallback)?.focus({ preventScroll: true });
      });
      openerRef.current = null;
    }
  }, [open]);

  const results = useMemo(() => {
    const normalizedQuery = query.trim().toLowerCase();
    if (!normalizedQuery) return items.slice(0, 10);

    return items
      .map((item) => {
        const searchable = [item.label, item.group, item.description, ...(item.keywords ?? [])]
          .filter(Boolean)
          .join(" ")
          .toLowerCase();
        const itemLabel = item.label.toLowerCase();
        const score = itemLabel === normalizedQuery ? 0 : itemLabel.startsWith(normalizedQuery) ? 1 : itemLabel.includes(normalizedQuery) ? 2 : searchable.includes(normalizedQuery) ? 3 : 99;
        return { item, score };
      })
      .filter((entry) => entry.score < 99)
      .sort((a, b) => a.score - b.score)
      .filter((entry, index, sorted) => {
        const identity = entry.item.to ?? `${entry.item.group ?? "Commands"}:${entry.item.label}`;
        return sorted.findIndex((candidate) => (candidate.item.to ?? `${candidate.item.group ?? "Commands"}:${candidate.item.label}`) === identity) === index;
      })
      .map((entry) => entry.item);
  }, [items, query]);

  useEffect(() => {
    setActiveIndex(0);
    optionRefs.current = [];
  }, [items, query]);

  const selectedIndex = Math.min(activeIndex, Math.max(0, results.length - 1));

  const groupedResults = useMemo(() => {
    const groups = new Map<string, Array<{ item: CommandPaletteItem; index: number }>>();

    results.forEach((item, index) => {
      const groupLabel = item.group ?? "Commands";
      const groupItems = groups.get(groupLabel) ?? [];
      groupItems.push({ item, index });
      groups.set(groupLabel, groupItems);
    });

    return Array.from(groups, ([groupLabel, groupItems]) => ({ label: groupLabel, items: groupItems }));
  }, [results]);

  useEffect(() => {
    if (open && results.length) scrollWithinContainer(resultsContainerRef.current, optionRefs.current[selectedIndex]);
  }, [selectedIndex, open, results.length]);

  const selectItem = (item: CommandPaletteItem) => {
    closePalette();
    onSelect(item);
  };

  const handleKeyDown = (event: KeyboardEvent<HTMLInputElement>) => {
    if (!results.length) return;

    if (event.key === "ArrowDown") {
      event.preventDefault();
      setActiveIndex((index) => (index + 1) % results.length);
    } else if (event.key === "ArrowUp") {
      event.preventDefault();
      setActiveIndex((index) => (index - 1 + results.length) % results.length);
    } else if (event.key === "Home") {
      event.preventDefault();
      setActiveIndex(0);
    } else if (event.key === "End") {
      event.preventDefault();
      setActiveIndex(results.length - 1);
    } else if (event.key === "Enter" && results[selectedIndex]) {
      event.preventDefault();
      selectItem(results[selectedIndex]);
    }
  };

  const activeOptionId = results[selectedIndex] ? `${listId}-option-${selectedIndex}` : undefined;

  return (
    <>
      <button
        ref={triggerRef}
        type="button"
        onClick={(event) => {
          openerRef.current = event.currentTarget;
          setOpen(true);
        }}
        aria-label={label}
        className="flex h-9 w-full min-w-0 items-center gap-2 rounded-md border border-[var(--vds-m3-color-outline-variant)] bg-[var(--vds-m3-color-background)] px-3 text-left text-xs text-[var(--vds-m3-color-on-surface-variant)] transition-colors hover:border-[var(--vds-m3-color-outline)] hover:text-[var(--vds-m3-color-on-surface-variant)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--vds-m3-color-primary)] sm:w-52 lg:w-60"
      >
        <Search aria-hidden="true" className="size-4" />
        <span className="min-w-0 flex-1 truncate">Search library…</span>
        {enableShortcut && <kbd className="shrink-0 rounded border border-[var(--vds-m3-color-outline-variant)] bg-[var(--vds-m3-color-surface-container)] px-1.5 py-0.5 text-xs">{shortcut}</kbd>}
      </button>

      <dialog
        ref={dialogRef}
        aria-label="Command palette"
        onCancel={(event) => {
          event.preventDefault();
          closePalette();
        }}
        onClick={(event) => {
          if (event.target === event.currentTarget) closePalette();
        }}
        className="m-auto max-h-[min(72vh,560px)] w-[min(calc(100%-2rem),38rem)] overflow-hidden rounded-xl border border-[var(--vds-m3-color-outline-variant)] bg-[var(--vds-m3-color-surface)] p-0 text-[var(--vds-m3-color-on-surface)] shadow-2xl outline-none focus:outline-none focus-visible:outline-none backdrop:bg-black/40 backdrop:backdrop-blur-[2px]"
      >
        <div className="flex items-center gap-3 border-b border-[var(--vds-m3-color-outline-variant)] px-4 py-3">
          <Search aria-hidden="true" className="size-5 text-[var(--vds-m3-color-on-surface-variant)]" />
          <input
            ref={inputRef}
            type="search"
            role="combobox"
            aria-label="Search commands"
            aria-autocomplete="list"
            aria-expanded={open}
            aria-controls={results.length ? listId : undefined}
            aria-activedescendant={activeOptionId}
            aria-describedby={instructionsId}
            autoComplete="off"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            onKeyDown={handleKeyDown}
            placeholder={placeholder}
            className="h-10 min-w-0 flex-1 rounded-[var(--vds-m3-shape-medium)] border border-[var(--vds-m3-color-outline-variant)] bg-[var(--vds-m3-color-surface)] px-3 text-sm text-[var(--vds-m3-color-on-surface)] outline-none transition-colors placeholder:text-[var(--vds-m3-color-on-surface-variant)] focus-visible:border-[var(--vds-m3-color-primary)] focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[color-mix(in_srgb,var(--vds-m3-color-primary)_20%,transparent)]"
          />
          <kbd className="rounded border border-[var(--vds-m3-color-outline-variant)] px-1.5 py-0.5 text-xs text-[var(--vds-m3-color-on-surface-variant)]">ESC</kbd>
        </div>

        <div ref={resultsContainerRef} className="max-h-[min(60vh,460px)] overflow-y-auto p-2">
          {results.length ? (
            <div id={listId} role="listbox" aria-label="Command results">
              {groupedResults.map((group) => (
                <div key={group.label} role="group" aria-label={group.label}>
                  <p aria-hidden="true" className="px-3 pb-1 pt-3 text-xs font-semibold uppercase tracking-wider text-[var(--vds-m3-color-on-surface-variant)]">
                    {group.label}
                  </p>
                  <div className="space-y-0.5">
                    {group.items.map(({ item, index }) => (
                      <button
                        type="button"
                        tabIndex={-1}
                        ref={(node) => { optionRefs.current[index] = node; }}
                        key={item.to ?? `${item.group ?? "Commands"}:${item.label}`}
                        id={`${listId}-option-${index}`}
                        role="option"
                        aria-selected={selectedIndex === index}
                        onMouseMove={() => setActiveIndex(index)}
                        onClick={() => selectItem(item)}
                        className={`flex w-full cursor-pointer items-center justify-between gap-3 rounded-md px-3 py-2.5 text-left text-sm transition-colors focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-[var(--vds-m3-color-primary)] ${selectedIndex === index ? "bg-[var(--vds-m3-color-surface-container)] text-[var(--vds-m3-color-on-surface)]" : "text-[var(--vds-m3-color-on-surface-variant)] hover:bg-[var(--vds-m3-color-surface-container)] hover:text-[var(--vds-m3-color-on-surface)]"}`}
                      >
                        <span className="min-w-0">
                          <span className="block truncate text-sm font-medium">{item.label}</span>
                          {item.description && <span className="mt-0.5 block truncate text-xs text-[var(--vds-m3-color-on-surface-variant)]">{item.description}</span>}
                        </span>
                        {selectedIndex === index && <CornerDownLeft aria-hidden="true" className="size-4 shrink-0" />}
                      </button>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <p role="status" className="px-3 py-10 text-center text-sm text-[var(--vds-m3-color-on-surface-variant)]">{emptyMessage}</p>
          )}
        </div>
        <div id={instructionsId} className="flex items-center gap-4 border-t border-[var(--vds-m3-color-outline-variant)] px-4 py-2.5 text-xs text-[var(--vds-m3-color-on-surface-variant)]">
          <span><kbd className="rounded border border-[var(--vds-m3-color-outline-variant)] px-1">↑</kbd> <kbd className="rounded border border-[var(--vds-m3-color-outline-variant)] px-1">↓</kbd> to navigate</span>
          <span><kbd className="rounded border border-[var(--vds-m3-color-outline-variant)] px-1">↵</kbd> to open</span>
          <span><kbd className="rounded border border-[var(--vds-m3-color-outline-variant)] px-1">esc</kbd> to close</span>
        </div>
      </dialog>
    </>
  );
}
