import { useCallback, useEffect, useId, useRef, useState, type ReactNode } from "react";
import { cn } from "../../../lib/cn";

export type PopoverProps = {
  trigger: ReactNode;
  children: ReactNode;
  label?: string;
  open?: boolean;
  defaultOpen?: boolean;
  onOpenChange?: (open: boolean) => void;
  align?: "start" | "center" | "end";
  side?: "top" | "bottom";
  className?: string;
};

export function Popover({ trigger, children, label = "Additional options", open, defaultOpen = false, onOpenChange, align = "start", side = "bottom", className }: PopoverProps) {
  const id = useId();
  const rootRef = useRef<HTMLDivElement>(null);
  const triggerRef = useRef<HTMLButtonElement>(null);
  const panelRef = useRef<HTMLDivElement>(null);
  const [internalOpen, setInternalOpen] = useState(defaultOpen);
  const isOpen = open ?? internalOpen;
  const setOpen = useCallback((next: boolean) => {
    if (open === undefined) setInternalOpen(next);
    onOpenChange?.(next);
  }, [open, onOpenChange]);

  useEffect(() => {
    if (!isOpen) return;
    const onPointerDown = (event: PointerEvent) => {
      if (!rootRef.current?.contains(event.target as Node)) setOpen(false);
    };
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        event.preventDefault();
        setOpen(false);
        triggerRef.current?.focus({ preventScroll: true });
      }
    };
    const onFocusIn = (event: FocusEvent) => { if (!rootRef.current?.contains(event.target as Node)) setOpen(false); };
    document.addEventListener("focusin", onFocusIn);
    document.addEventListener("pointerdown", onPointerDown);
    document.addEventListener("keydown", onKeyDown);
    return () => {
      document.removeEventListener("focusin", onFocusIn);
      document.removeEventListener("pointerdown", onPointerDown);
      document.removeEventListener("keydown", onKeyDown);
    };
  }, [isOpen, setOpen]);

  useEffect(() => {
    if (isOpen) {
      const panel = panelRef.current;
      const first = panel?.querySelector<HTMLElement>("button:not(:disabled), input:not(:disabled), select:not(:disabled), textarea:not(:disabled), a[href], [tabindex]:not([tabindex='-1'])");
      (first ?? panel)?.focus({ preventScroll: true });
    }
  }, [isOpen]);

  return (
    <div ref={rootRef} className={cn("relative inline-flex", className)}>
      <button ref={triggerRef} type="button" aria-haspopup="dialog" aria-expanded={isOpen} aria-controls={`${id}-panel`}
        onClick={() => setOpen(!isOpen)}
        className="inline-flex items-center justify-center rounded-[var(--vds-m3-shape-medium)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--vds-m3-color-primary)]">
        {trigger}
      </button>
      {isOpen && <div id={`${id}-panel`} ref={panelRef} role="dialog" aria-label={label} tabIndex={-1}
        className={cn("absolute z-50 min-w-56 rounded-[var(--vds-m3-shape-large)] border border-[var(--vds-m3-color-outline-variant)] bg-[var(--vds-m3-color-surface-container)] p-4 shadow-[var(--vds-m3-elevation-shadow-level3)]",
          side === "top" ? "bottom-full mb-2" : "top-full mt-2",
          align === "end" ? "right-0" : align === "center" ? "left-1/2 -translate-x-1/2" : "left-0")}>
        {children}
      </div>}
    </div>
  );
}
