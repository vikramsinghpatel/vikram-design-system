import { useEffect, useId, useRef, useState, type KeyboardEvent } from "react";
import { ChevronDown } from "lucide-react";
import { cn } from "../../../lib/cn";

export type DropdownItem = { label: string; onSelect?: () => void; disabled?: boolean; destructive?: boolean };
export type DropdownMenuProps = { label: string; items: DropdownItem[] };

export function DropdownMenu({ label, items }: DropdownMenuProps) {
  const [open, setOpen] = useState(false);
  const id = useId();
  const rootRef = useRef<HTMLDivElement>(null);
  const triggerRef = useRef<HTMLButtonElement>(null);
  const menuRef = useRef<HTMLDivElement>(null);
  const initialFocusRef = useRef<"first" | "last">("first");
  const hasEnabledItems = items.some((item) => !item.disabled);

  useEffect(() => {
    if (!open) return;
    const onPointerDown = (event: PointerEvent) => {
      if (rootRef.current && !rootRef.current.contains(event.target as Node)) setOpen(false);
    };
    const onFocusIn = (event: FocusEvent) => {
      if (rootRef.current && !rootRef.current.contains(event.target as Node)) setOpen(false);
    };
    const frame = requestAnimationFrame(() => {
      const controls = Array.from(menuRef.current?.querySelectorAll<HTMLButtonElement>('button[role="menuitem"]:not(:disabled)') ?? []);
      const target = initialFocusRef.current === "last" ? controls[controls.length - 1] : controls[0];
      target?.focus();
      initialFocusRef.current = "first";
    });
    document.addEventListener("pointerdown", onPointerDown);
    document.addEventListener("focusin", onFocusIn);
    return () => {
      cancelAnimationFrame(frame);
      document.removeEventListener("pointerdown", onPointerDown);
      document.removeEventListener("focusin", onFocusIn);
    };
  }, [open]);

  const close = (restoreFocus = true) => {
    setOpen(false);
    if (restoreFocus && triggerRef.current?.isConnected) triggerRef.current.focus();
  };

  const onMenuKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
    const controls = Array.from(menuRef.current?.querySelectorAll<HTMLButtonElement>('button[role="menuitem"]:not(:disabled)') ?? []);
    if (event.key === "Escape") {
      event.preventDefault();
      close();
      return;
    }
    if (event.key === "Tab") {
      close();
      return;
    }
    if (!controls.length) return;
    const current = controls.indexOf(document.activeElement as HTMLButtonElement);
    if (event.key === "ArrowDown" || event.key === "ArrowUp") {
      event.preventDefault();
      const direction = event.key === "ArrowDown" ? 1 : -1;
      const next = current < 0 ? (direction === 1 ? 0 : controls.length - 1) : (current + direction + controls.length) % controls.length;
      controls[next]?.focus();
    }
    if (event.key === "Home") { event.preventDefault(); controls[0]?.focus(); }
    if (event.key === "End") { event.preventDefault(); controls[controls.length - 1]?.focus(); }
  };

  return (
    <div ref={rootRef} className="relative inline-block text-sm">
      <button
        ref={triggerRef}
        id={`${id}-trigger`}
        type="button"
        aria-haspopup="menu"
        aria-expanded={open}
        aria-controls={open ? `${id}-menu` : undefined}
        disabled={!hasEnabledItems}
        onClick={() => {
          initialFocusRef.current = "first";
          setOpen((value) => !value);
        }}
        onKeyDown={(event) => {
          if ((event.key === "ArrowDown" || event.key === "ArrowUp") && !open && hasEnabledItems) {
            event.preventDefault();
            initialFocusRef.current = event.key === "ArrowUp" ? "last" : "first";
            setOpen(true);
          }
        }}
        className="relative isolate flex h-9 items-center gap-2 overflow-hidden rounded-[var(--vds-m3-shape-full)] border border-[var(--vds-m3-color-outline)] bg-[var(--vds-m3-color-surface-container-low)] px-3 text-sm font-medium text-[var(--vds-m3-color-on-surface)] transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--vds-m3-color-primary)] before:content-[''] before:pointer-events-none before:absolute before:inset-0 before:bg-current before:opacity-0 hover:before:opacity-[var(--vds-m3-state-layer-hover)] focus-visible:before:opacity-[var(--vds-m3-state-layer-focus)] active:before:opacity-[var(--vds-m3-state-layer-pressed)] disabled:pointer-events-none disabled:opacity-50"
      >
        {label}
        <ChevronDown aria-hidden="true" size={16} className={cn("shrink-0 transition-transform", open && "rotate-180")} />
      </button>
      {open && (
        <div
          ref={menuRef}
          id={`${id}-menu`}
          role="menu"
          aria-orientation="vertical"
          aria-labelledby={`${id}-trigger`}
          onKeyDown={onMenuKeyDown}
          className="absolute left-0 top-full z-50 mt-2 min-w-48 rounded-[var(--vds-m3-shape-medium)] border border-[var(--vds-m3-color-outline-variant)] bg-[var(--vds-m3-color-surface-container)] p-1 shadow-[var(--vds-m3-elevation-shadow-level2)]"
        >
          {items.map((item, index) => (
            <button
              key={`${item.label}-${index}`}
              type="button"
              role="menuitem"
              tabIndex={-1}
              disabled={item.disabled}
              onClick={() => {
                try { item.onSelect?.(); } finally { close(); }
              }}
              className={cn(
                "relative isolate flex min-h-10 w-full items-center overflow-hidden rounded-[var(--vds-m3-shape-extra-small)] px-3 py-2 text-left text-sm transition-colors focus-visible:outline-2 focus-visible:outline-inset focus-visible:outline-[var(--vds-m3-color-primary)] before:content-[''] before:pointer-events-none before:absolute before:inset-0 before:bg-current before:opacity-0 hover:before:opacity-[var(--vds-m3-state-layer-hover)] focus-visible:before:opacity-[var(--vds-m3-state-layer-focus)] active:before:opacity-[var(--vds-m3-state-layer-pressed)] disabled:cursor-not-allowed disabled:opacity-40",
                item.destructive ? "text-[var(--vds-m3-color-error)]" : "text-[var(--vds-m3-color-on-surface)]",
              )}
            >
              {item.label}
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
