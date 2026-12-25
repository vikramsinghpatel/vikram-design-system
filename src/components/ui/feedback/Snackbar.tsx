import { useEffect } from "react";
import { X } from "lucide-react";
import { cn } from "../../../lib/cn";

export type SnackbarProps = {
  open: boolean;
  message: string;
  actionLabel?: string;
  onAction?: () => void;
  onClose: () => void;
  duration?: number;
  className?: string;
};

export function Snackbar({ open, message, actionLabel, onAction, onClose, duration = 5000, className }: SnackbarProps) {
  useEffect(() => {
    if (!open || duration <= 0) return;
    const timeout = window.setTimeout(onClose, duration);
    return () => window.clearTimeout(timeout);
  }, [open, duration, onClose]);

  if (!open) return null;
  return <div role="status" aria-live="polite" className={cn(
    "fixed inset-x-4 bottom-4 z-[var(--vds-z-index-toast)] mx-auto flex max-w-xl items-center gap-4 rounded-[var(--vds-m3-shape-small)] bg-[var(--vds-m3-color-inverse-surface)] px-4 py-3 text-sm text-[var(--vds-m3-color-inverse-on-surface)] shadow-[var(--vds-m3-elevation-shadow-level3)] sm:inset-x-auto sm:bottom-6",
    className,
  )}>
    <span className="min-w-0 flex-1">{message}</span>
    {actionLabel && onAction && <button type="button" onClick={() => { onAction(); onClose(); }} className="min-h-9 shrink-0 rounded-full px-3 text-sm font-medium text-[var(--vds-m3-color-inverse-primary)] hover:bg-white/10 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--vds-m3-color-inverse-primary)]">{actionLabel}</button>}
    <button type="button" aria-label="Dismiss notification" onClick={onClose} className="inline-flex size-8 shrink-0 items-center justify-center rounded-full hover:bg-white/10 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--vds-m3-color-inverse-primary)]"><X aria-hidden="true" size={16} /></button>
  </div>;
}
