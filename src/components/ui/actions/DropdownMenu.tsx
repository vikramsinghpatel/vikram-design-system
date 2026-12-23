import { useEffect, useRef, useState, type KeyboardEvent } from "react";
import { cn } from "../../../lib/cn";

type DropdownItem = { label: string; onSelect?: () => void; disabled?: boolean; destructive?: boolean };

export function DropdownMenu({ label, items }: { label: string; items: DropdownItem[] }) {
  const [open, setOpen] = useState(false);
  const rootRef = useRef<HTMLDivElement>(null);
  const triggerRef = useRef<HTMLButtonElement>(null);
  const menuRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!open) return;
    const onPointerDown = (event: PointerEvent) => {
      if (rootRef.current && !rootRef.current.contains(event.target as Node)) setOpen(false);
    };
    document.addEventListener("pointerdown", onPointerDown);
    return () => document.removeEventListener("pointerdown", onPointerDown);
  }, [open]);

  const close = () => {
    setOpen(false);
    triggerRef.current?.focus();
  };

  const onMenuKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
    const controls = Array.from(menuRef.current?.querySelectorAll<HTMLButtonElement>('button[role="menuitem"]:not(:disabled)') ?? []);
    const current = controls.indexOf(document.activeElement as HTMLButtonElement);
    if (event.key === "Escape") { event.preventDefault(); close(); }
    if (event.key === "ArrowDown" || event.key === "ArrowUp") {
      event.preventDefault();
      const direction = event.key === "ArrowDown" ? 1 : -1;
      controls[(current + direction + controls.length) % controls.length]?.focus();
    }
    if (event.key === "Home") { event.preventDefault(); controls[0]?.focus(); }
    if (event.key === "End") { event.preventDefault(); controls[controls.length - 1]?.focus(); }
  };

  return <div ref={rootRef} className="relative inline-block text-sm">
    <button ref={triggerRef} type="button" aria-haspopup="menu" aria-expanded={open} onClick={() => setOpen((value) => !value)} onKeyDown={(event) => { if ((event.key === "ArrowDown" || event.key === "Enter" || event.key === " ") && !open) { event.preventDefault(); setOpen(true); requestAnimationFrame(() => menuRef.current?.querySelector<HTMLButtonElement>('button[role="menuitem"]:not(:disabled)')?.focus()); } }} className="flex h-9 items-center gap-2 rounded-lg border border-border bg-surface px-3 text-xs font-medium transition-colors hover:bg-surface-muted focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus">
      {label}<span aria-hidden="true" className={cn("material-symbols-rounded text-base transition-transform", open && "rotate-180")}>keyboard_arrow_down</span>
    </button>
    {open && <div ref={menuRef} role="menu" aria-label={label} onKeyDown={onMenuKeyDown} className="absolute left-0 top-full z-50 mt-2 min-w-48 rounded-lg border border-border bg-surface p-1 shadow-[var(--elevation-overlay)]">
      {items.map((item) => <button key={item.label} type="button" role="menuitem" disabled={item.disabled} onClick={() => { item.onSelect?.(); close(); }} className={cn("flex min-h-9 w-full items-center rounded-md px-3 py-2 text-left text-xs transition-colors hover:bg-surface-muted focus-visible:bg-surface-muted focus-visible:outline-none disabled:cursor-not-allowed disabled:opacity-40", item.destructive ? "text-danger" : "text-foreground")}>{item.label}</button>)}
    </div>}
  </div>;
}
