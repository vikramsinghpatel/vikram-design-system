import { useEffect, useId, useLayoutEffect, useMemo, useRef, useState, type KeyboardEvent } from "react";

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
};

export function CommandPalette({
  items,
  onSelect,
  placeholder = "Search pages, components and patterns…",
  emptyMessage = "No matching results.",
  label = "Open command palette",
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
  const listId = useId();

  useLayoutEffect(() => {
    const isMac = /Mac|iPhone|iPad/.test(navigator.platform);
    setShortcut(isMac ? "⌘ K" : "Ctrl K");

    const handleShortcut = (event: globalThis.KeyboardEvent) => {
      if (event.key === "Escape" && dialogRef.current?.open) {
        event.preventDefault();
        event.stopPropagation();
        setOpen(false);
        setQuery("");
        return;
      }

      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === "k") {
        event.preventDefault();
        event.stopPropagation();
        if (dialogRef.current?.open) {
          setOpen(false);
        } else {
          const activeElement = document.activeElement;
          openerRef.current = activeElement instanceof HTMLElement && activeElement !== document.body
            ? activeElement
            : triggerRef.current;
          setOpen(true);
        }
      }
    };

    window.addEventListener("keydown", handleShortcut, true);
    return () => window.removeEventListener("keydown", handleShortcut, true);
  }, []);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    if (open && !dialog.open) {
      dialog.showModal();
      const frame = requestAnimationFrame(() => inputRef.current?.focus());
      return () => cancelAnimationFrame(frame);
    }
    if (!open && dialog.open) {
      dialog.close();
      openerRef.current?.focus();
      openerRef.current = null;
    }
  }, [open]);

  const results = useMemo(() => {
    const normalizedQuery = query.trim().toLowerCase();
    if (!normalizedQuery) return items.slice(0, 12);

    return items
      .map((item) => {
        const searchable = [item.label, item.group, item.description, ...(item.keywords ?? [])]
          .filter(Boolean)
          .join(" ")
          .toLowerCase();
        const label = item.label.toLowerCase();
        const score = label === normalizedQuery ? 0 : label.startsWith(normalizedQuery) ? 1 : label.includes(normalizedQuery) ? 2 : searchable.includes(normalizedQuery) ? 3 : 99;
        return { item, score };
      })
      .filter((entry) => entry.score < 99)
      .sort((a, b) => a.score - b.score)
      .filter((entry, index, sorted) => {
        const identity = entry.item.to ?? `${entry.item.group ?? "Commands"}:${entry.item.label}`;
        return sorted.findIndex((candidate) => (candidate.item.to ?? `${candidate.item.group ?? "Commands"}:${candidate.item.label}`) === identity) === index;
      })
      .slice(0, 12)
      .map((entry) => entry.item);
  }, [items, query]);

  useEffect(() => {
    setActiveIndex(0);
    optionRefs.current = [];
  }, [query]);

  const groupedResults = useMemo(() => {
    const groups = new Map<string, Array<{ item: CommandPaletteItem; index: number }>>();

    results.forEach((item, index) => {
      const groupLabel = item.group ?? "Commands";
      const groupItems = groups.get(groupLabel) ?? [];
      groupItems.push({ item, index });
      groups.set(groupLabel, groupItems);
    });

    return Array.from(groups, ([label, groupItems]) => ({ label, items: groupItems }));
  }, [results]);

  useEffect(() => {
    if (open && results.length) optionRefs.current[activeIndex]?.scrollIntoView({ block: "nearest" });
  }, [activeIndex, open, results.length]);

  const selectItem = (item: CommandPaletteItem) => {
    setOpen(false);
    setQuery("");
    onSelect(item);
  };

  const handleKeyDown = (event: KeyboardEvent<HTMLInputElement>) => {
    if (event.key === "ArrowDown" && results.length) {
      event.preventDefault();
      setActiveIndex((index) => (index + 1) % results.length);
    } else if (event.key === "ArrowUp" && results.length) {
      event.preventDefault();
      setActiveIndex((index) => (index - 1 + results.length) % results.length);
    } else if (event.key === "Home" && results.length) {
      event.preventDefault();
      setActiveIndex(0);
    } else if (event.key === "End" && results.length) {
      event.preventDefault();
      setActiveIndex(results.length - 1);
    } else if (event.key === "Enter" && results[activeIndex]) {
      event.preventDefault();
      selectItem(results[activeIndex]);
    }
  };

  const activeOptionId = results[activeIndex] ? `${listId}-option-${activeIndex}` : undefined;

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
        className="flex h-9 w-full min-w-0 items-center gap-2 rounded-md border border-border bg-background px-3 text-left text-xs text-foreground-tertiary transition-colors hover:border-foreground-tertiary hover:text-foreground-secondary focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus sm:w-52 lg:w-60"
      >
        <span aria-hidden="true" className="material-symbols-rounded text-sm">search</span>
        <span className="min-w-0 flex-1 truncate">Search library…</span>
        <kbd className="shrink-0 rounded border border-border bg-surface-muted px-1.5 py-0.5 text-3xs">{shortcut}</kbd>
      </button>

      <dialog
        ref={dialogRef}
        aria-label="Command palette"
        onCancel={(event) => {
          event.preventDefault();
          setOpen(false);
          setQuery("");
        }}
        onClick={(event) => {
          if (event.target === event.currentTarget) {
            setOpen(false);
            setQuery("");
          }
        }}
        className="m-auto max-h-[min(72vh,560px)] w-[min(calc(100%-2rem),38rem)] overflow-hidden rounded-xl border border-border bg-surface p-0 text-foreground shadow-2xl backdrop:bg-black/40 backdrop:backdrop-blur-[2px]"
      >
        <div className="flex items-center gap-3 border-b border-border px-4">
          <span aria-hidden="true" className="material-symbols-rounded text-lg text-foreground-tertiary">search</span>
          <input
            ref={inputRef}
            type="search"
            role="combobox"
            aria-label="Search commands"
            aria-autocomplete="list"
            aria-expanded={results.length > 0}
            aria-controls={results.length ? listId : undefined}
            aria-activedescendant={activeOptionId}
            autoComplete="off"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            onKeyDown={handleKeyDown}
            placeholder={placeholder}
            className="h-14 min-w-0 flex-1 bg-transparent text-sm outline-none placeholder:text-foreground-tertiary"
          />
          <kbd className="rounded border border-border px-1.5 py-0.5 text-2xs text-foreground-tertiary">ESC</kbd>
        </div>

        <div className="max-h-[min(60vh,460px)] overflow-y-auto p-2">
          {results.length ? (
            <div id={listId} role="listbox" aria-label="Command results">
              {groupedResults.map((group) => (
                <div key={group.label} role="group" aria-label={group.label}>
                  <p aria-hidden="true" className="px-3 pb-1 pt-3 text-2xs font-semibold uppercase tracking-wider text-foreground-tertiary">
                    {group.label}
                  </p>
                  <div className="space-y-0.5">
                    {group.items.map(({ item, index }) => (
                      <button
                        ref={(node) => { optionRefs.current[index] = node; }}
                        key={item.to ?? item.label}
                        id={`${listId}-option-${index}`}
                        type="button"
                        role="option"
                        tabIndex={-1}
                        aria-selected={activeIndex === index}
                        onMouseMove={() => setActiveIndex(index)}
                        onClick={() => selectItem(item)}
                        className={`flex w-full items-center justify-between gap-3 rounded-md px-3 py-2.5 text-left text-sm transition-colors focus-visible:outline-2 focus-visible:outline-focus ${activeIndex === index ? "bg-surface-muted text-foreground" : "text-foreground-secondary hover:bg-surface-muted hover:text-foreground"}`}
                      >
                        <span className="min-w-0">
                          <span className="block truncate text-xs font-medium">{item.label}</span>
                          {item.description && <span className="mt-0.5 block truncate text-2xs text-foreground-tertiary">{item.description}</span>}
                        </span>
                        {activeIndex === index && <span aria-hidden="true" className="material-symbols-rounded shrink-0 text-sm">keyboard_return</span>}
                      </button>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <p role="status" className="px-3 py-10 text-center text-xs text-foreground-tertiary">{emptyMessage}</p>
          )}
        </div>
        <div className="flex items-center gap-4 border-t border-border px-4 py-2.5 text-2xs text-foreground-tertiary">
          <span><kbd className="rounded border border-border px-1">↑</kbd> <kbd className="rounded border border-border px-1">↓</kbd> to navigate</span>
          <span><kbd className="rounded border border-border px-1">↵</kbd> to open</span>
          <span><kbd className="rounded border border-border px-1">esc</kbd> to close</span>
        </div>
      </dialog>
    </>
  );
}
