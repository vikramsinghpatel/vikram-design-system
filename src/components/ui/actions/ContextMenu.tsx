import { useEffect, useId, useRef, useState, type ReactNode } from "react";
import { cn } from "../../../lib/cn";

export type ContextMenuItem = { label: string; onSelect?: () => void; disabled?: boolean; destructive?: boolean; dividerBefore?: boolean };
export type ContextMenuProps = { children: ReactNode; items: ContextMenuItem[]; label?: string; className?: string };

export function ContextMenu({ children, items, label = "Context actions", className }: ContextMenuProps) {
  const id = useId();
  const rootRef = useRef<HTMLDivElement>(null);
  const triggerRef = useRef<HTMLElement | null>(null);
  const firstItemRef = useRef<HTMLButtonElement>(null);
  const [position, setPosition] = useState<{ x: number; y: number } | null>(null);
  useEffect(() => {
    if (!position) return;
    const close = () => setPosition(null);
    const onPointerDown = (event: PointerEvent) => { if (!rootRef.current?.contains(event.target as Node)) close(); };
    const keydown = (event: KeyboardEvent) => {
      if (event.key === "Escape") { event.preventDefault(); close(); triggerRef.current?.focus({ preventScroll: true }); }
      if (event.key === "ArrowDown") {
        event.preventDefault();
        const buttons = Array.from(rootRef.current?.querySelectorAll<HTMLButtonElement>("button:not(:disabled)") ?? []);
        const index = buttons.indexOf(document.activeElement as HTMLButtonElement);
        buttons[(index + 1) % buttons.length]?.focus();
      }
      if (event.key === "ArrowUp") {
        event.preventDefault();
        const buttons = Array.from(rootRef.current?.querySelectorAll<HTMLButtonElement>("button:not(:disabled)") ?? []);
        const index = buttons.indexOf(document.activeElement as HTMLButtonElement);
        buttons[(index - 1 + buttons.length) % buttons.length]?.focus();
      }
    };
    document.addEventListener("pointerdown", onPointerDown);
    document.addEventListener("keydown", keydown);
    firstItemRef.current?.focus();
    return () => { document.removeEventListener("pointerdown", onPointerDown); document.removeEventListener("keydown", keydown); };
  }, [position]);
  return (
    <div className={cn("relative", className)} tabIndex={0} onKeyDown={(event) => {
      if (event.shiftKey && event.key === "F10") {
        event.preventDefault();
        triggerRef.current = event.currentTarget;
        const rect = event.currentTarget.getBoundingClientRect();
        setPosition({ x: Math.max(0, Math.min(rect.left, window.innerWidth - 220)), y: Math.max(0, Math.min(rect.bottom, window.innerHeight - items.length * 44 - 16)) });
      }
    }} onContextMenu={(event) => {
      event.preventDefault();
      triggerRef.current = event.currentTarget;
      setPosition({ x: Math.max(0, Math.min(event.clientX, window.innerWidth - 220)), y: Math.max(0, Math.min(event.clientY, window.innerHeight - items.length * 44 - 16)) });
    }}>
      {children}
      {position && <div ref={rootRef} id={id} role="menu" aria-label={label} style={{ position: "fixed", left: position.x, top: position.y, zIndex: 1000 }}
        className="min-w-52 rounded-[var(--vds-m3-shape-medium)] border border-[var(--vds-m3-color-outline-variant)] bg-[var(--vds-m3-color-surface-container)] p-1.5 shadow-[var(--vds-m3-elevation-shadow-level3)]">
        {items.map((item, index) => <div key={item.label}>
          {item.dividerBefore && <div role="separator" className="my-1.5 border-t border-[var(--vds-m3-color-outline-variant)]" />}
          <button ref={index === items.findIndex((entry) => !entry.disabled) ? firstItemRef : undefined} type="button" role="menuitem" disabled={item.disabled}
            onClick={() => { item.onSelect?.(); setPosition(null); }}
            className={cn("w-full rounded-md px-3 py-2 text-left text-sm focus-visible:outline-2 focus-visible:outline-[var(--vds-m3-color-primary)] disabled:opacity-40",
              item.destructive ? "text-[var(--vds-m3-color-error)]" : "text-[var(--vds-m3-color-on-surface)]", "hover:bg-[var(--vds-m3-color-surface-container-high)]")}>{item.label}</button>
        </div>)}
      </div>}
    </div>
  );
}
