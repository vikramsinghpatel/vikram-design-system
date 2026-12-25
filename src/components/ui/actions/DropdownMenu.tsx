import { useEffect, useId, useRef, useState, type KeyboardEvent, type ReactNode } from "react";
import { ChevronDown } from "lucide-react";
import { cn } from "../../../lib/cn";
import { scrollWithinContainer } from "../../../lib/scrollWithinContainer";

export type DropdownItem = { label: string; onSelect?: () => void; disabled?: boolean; destructive?: boolean; selected?: boolean; leadingIcon?: ReactNode; supportingText?: string; trailingText?: string; shortcut?: string; dividerBefore?: boolean };
export type DropdownMenuProps = { label: string; items: DropdownItem[]; align?: "start" | "end"; variant?: "standard" | "vibrant" };

export function DropdownMenu({ label, items, align = "start", variant = "standard" }: DropdownMenuProps) {
  const [open, setOpen] = useState(false);
  const id = useId();
  const rootRef = useRef<HTMLDivElement>(null);
  const triggerRef = useRef<HTMLButtonElement>(null);
  const menuRef = useRef<HTMLDivElement>(null);
  const initialFocusRef = useRef<"first" | "last">("first");
  const hasEnabledItems = items.some((item) => !item.disabled);
  const focusMenuItem = (item: HTMLButtonElement | undefined) => {
    if (!item) return;
    item.focus({ preventScroll: true });
    scrollWithinContainer(menuRef.current, item);
  };
  useEffect(() => {
    if (!open) return;
    const onPointerDown = (event: PointerEvent) => { if (rootRef.current && !rootRef.current.contains(event.target as Node)) setOpen(false); };
    const onFocusIn = (event: FocusEvent) => { if (rootRef.current && !rootRef.current.contains(event.target as Node)) setOpen(false); };
    const frame = requestAnimationFrame(() => {
      const controls = Array.from(menuRef.current?.querySelectorAll<HTMLButtonElement>('button[role^="menuitem"]:not(:disabled)') ?? []);
      focusMenuItem(initialFocusRef.current === "last" ? controls[controls.length - 1] : controls[0]);
      initialFocusRef.current = "first";
    });
    document.addEventListener("pointerdown", onPointerDown); document.addEventListener("focusin", onFocusIn);
    return () => { cancelAnimationFrame(frame); document.removeEventListener("pointerdown", onPointerDown); document.removeEventListener("focusin", onFocusIn); };
  }, [open]);
  const close = (restoreFocus = true) => { setOpen(false); if (restoreFocus && triggerRef.current?.isConnected) triggerRef.current.focus({ preventScroll: true }); };
  const onMenuKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
    const controls = Array.from(menuRef.current?.querySelectorAll<HTMLButtonElement>('button[role^="menuitem"]:not(:disabled)') ?? []);
    if (event.key === "Escape") { event.preventDefault(); close(); return; }
    if (event.key === "Tab") { close(false); return; }
    if (!controls.length) return;
    const current = controls.indexOf(document.activeElement as HTMLButtonElement);
    if (event.key === "ArrowDown" || event.key === "ArrowUp") { event.preventDefault(); const direction = event.key === "ArrowDown" ? 1 : -1; const next = current < 0 ? (direction === 1 ? 0 : controls.length - 1) : (current + direction + controls.length) % controls.length; focusMenuItem(controls[next]); }
    if (event.key === "Home") { event.preventDefault(); focusMenuItem(controls[0]); }
    if (event.key === "End") { event.preventDefault(); focusMenuItem(controls[controls.length - 1]); }
  };
  return <div ref={rootRef} className="relative inline-block text-sm">
    <button ref={triggerRef} id={`${id}-trigger`} type="button" aria-haspopup="menu" aria-expanded={open} aria-controls={open ? `${id}-menu` : undefined} disabled={!hasEnabledItems}
      onClick={() => { initialFocusRef.current = "first"; setOpen((current) => !current); }}
      onKeyDown={(event) => { if ((event.key === "ArrowDown" || event.key === "ArrowUp") && !open && hasEnabledItems) { event.preventDefault(); initialFocusRef.current = event.key === "ArrowUp" ? "last" : "first"; setOpen(true); } }}
      className="relative isolate flex h-10 items-center gap-2 overflow-hidden rounded-[var(--vds-m3-shape-full)] border border-[var(--vds-m3-color-outline)] bg-[var(--vds-m3-color-surface-container-low)] px-4 text-sm font-medium text-[var(--vds-m3-color-on-surface)] transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--vds-m3-color-primary)] before:content-[''] before:pointer-events-none before:absolute before:inset-0 before:bg-current before:opacity-0 hover:before:opacity-[var(--vds-m3-state-layer-hover)] focus-visible:before:opacity-[var(--vds-m3-state-layer-focus)] active:before:opacity-[var(--vds-m3-state-layer-pressed)] disabled:pointer-events-none disabled:opacity-50">
      {label}<ChevronDown aria-hidden="true" size={16} className={cn("shrink-0 transition-transform", open && "rotate-180")} />
    </button>
    {open && <div ref={menuRef} id={`${id}-menu`} role="menu" aria-orientation="vertical" aria-labelledby={`${id}-trigger`} onKeyDown={onMenuKeyDown}
      className={cn("absolute top-full z-50 mt-2 max-h-[min(24rem,70vh)] min-w-56 overflow-y-auto rounded-[var(--vds-m3-shape-medium)] border border-[var(--vds-m3-color-outline-variant)] p-1.5 shadow-[var(--vds-m3-elevation-shadow-level3)]", align === "end" ? "right-0" : "left-0", variant === "vibrant" ? "bg-[var(--vds-m3-color-tertiary-container)] text-[var(--vds-m3-color-on-tertiary-container)]" : "bg-[var(--vds-m3-color-surface-container)]")}>
      {items.map((item, index) => <div key={`${item.label}-${index}`}>
        {item.dividerBefore && index > 0 && <div role="separator" className="my-1.5 border-t border-[var(--vds-m3-color-outline-variant)]" />}
        <button type="button" role={item.selected === undefined ? "menuitem" : "menuitemradio"} aria-checked={item.selected} tabIndex={-1} disabled={item.disabled} onClick={() => { try { item.onSelect?.(); } finally { close(); } }}
          className={cn("relative isolate flex min-h-12 w-full items-center gap-3 overflow-hidden rounded-[var(--vds-m3-shape-extra-small)] px-3 py-2 text-left transition-colors focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-[var(--vds-m3-color-primary)] before:content-[''] before:pointer-events-none before:absolute before:inset-0 before:bg-current before:opacity-0 hover:before:opacity-[var(--vds-m3-state-layer-hover)] focus-visible:before:opacity-[var(--vds-m3-state-layer-focus)] active:before:opacity-[var(--vds-m3-state-layer-pressed)] disabled:cursor-not-allowed disabled:opacity-40", item.selected && "bg-[var(--vds-m3-color-secondary-container)] text-[var(--vds-m3-color-on-secondary-container)]", item.destructive && "text-[var(--vds-m3-color-error)]", !item.selected && !item.destructive && "text-[var(--vds-m3-color-on-surface)]")}>
          {item.leadingIcon && <span aria-hidden="true" className="shrink-0">{item.leadingIcon}</span>}
          <span className="min-w-0 flex-1"><span className="block text-sm">{item.label}</span>{item.supportingText && <span className="mt-0.5 block text-xs text-[var(--vds-m3-color-on-surface-variant)]">{item.supportingText}</span>}</span>
          {item.trailingText && <span className="text-xs text-[var(--vds-m3-color-on-surface-variant)]">{item.trailingText}</span>}
          {item.shortcut && <kbd className="rounded bg-[var(--vds-m3-color-surface-container-high)] px-1.5 py-0.5 text-[11px] text-[var(--vds-m3-color-on-surface-variant)]">{item.shortcut}</kbd>}
        </button>
      </div>)}
    </div>}
  </div>;
}
export const Menu = DropdownMenu;
