import { useEffect, useId, useRef, type MouseEvent, type ReactNode, type RefObject } from "react";

export type DialogSize = "sm" | "md" | "lg";
export type DialogRole = "dialog" | "alertdialog";

export type DialogProps = {
  open: boolean;
  onClose: () => void;
  title: string;
  description?: string;
  children: ReactNode;
  size?: DialogSize;
  role?: DialogRole;
  closeLabel?: string;
  closeOnBackdrop?: boolean;
  showCloseButton?: boolean;
  initialFocusRef?: RefObject<HTMLElement | null>;
};

const sizes: Record<DialogSize, string> = {
  sm: "max-w-sm",
  md: "max-w-lg",
  lg: "max-w-2xl",
};

export function Dialog({
  open,
  onClose,
  title,
  description,
  children,
  size = "md",
  role = "dialog",
  closeLabel = "Close dialog",
  closeOnBackdrop = true,
  showCloseButton = true,
  initialFocusRef,
}: DialogProps) {
  const ref = useRef<HTMLDialogElement>(null);
  const openerRef = useRef<HTMLElement | null>(null);
  const id = useId();
  const titleId = `${id}-title`;
  const descriptionId = `${id}-description`;

  useEffect(() => {
    const node = ref.current;
    if (!node) return;

    if (open) {
      if (!node.open) {
        openerRef.current = document.activeElement instanceof HTMLElement ? document.activeElement : null;
        node.showModal();
      }
      const frame = requestAnimationFrame(() => {
        if (!node.open) return;
        const requestedTarget = initialFocusRef?.current;
        if (requestedTarget && node.contains(requestedTarget)) requestedTarget.focus();
        else {
          const fallback = node.querySelector<HTMLElement>('button:not(:disabled), [href], input:not(:disabled), select:not(:disabled), textarea:not(:disabled), [tabindex]:not([tabindex="-1"])');
          if (fallback) fallback.focus();
          else node.focus();
        }
      });
      return () => cancelAnimationFrame(frame);
    }

    if (!open && node.open) {
      node.close();
      if (openerRef.current?.isConnected) openerRef.current.focus();
      openerRef.current = null;
    }
  }, [open, initialFocusRef]);

  useEffect(() => {
    const node = ref.current;
    return () => {
      if (node?.open) node.close();
      if (openerRef.current?.isConnected) openerRef.current.focus();
      openerRef.current = null;
    };
  }, []);

  const handleBackdropClick = (event: MouseEvent<HTMLDialogElement>) => {
    if (closeOnBackdrop && event.target === event.currentTarget) onClose();
  };

  return (
    <dialog
      ref={ref}
      role={role}
      aria-labelledby={titleId}
      aria-describedby={description ? descriptionId : undefined}
      tabIndex={-1}
      onCancel={(event) => {
        event.preventDefault();
        onClose();
      }}
      onClick={handleBackdropClick}
      className={`m-auto w-[min(calc(100%-2rem),48rem)] ${sizes[size]} rounded-xl border border-[var(--vds-m3-color-outline-variant)] bg-[var(--vds-m3-color-surface)] p-0 text-[var(--vds-m3-color-on-surface)] shadow-2xl backdrop:bg-black/40 backdrop:backdrop-blur-[2px]`}
    >
      <div className="flex items-start justify-between gap-4 border-b border-[var(--vds-m3-color-outline-variant)] px-5 py-4">
        <div className="min-w-0">
          <h2 id={titleId} className="text-base font-semibold">{title}</h2>
          {description && <p id={descriptionId} className="mt-1 text-sm leading-6 text-[var(--vds-m3-color-on-surface-variant)]">{description}</p>}
        </div>
        {showCloseButton && (
          <button
            type="button"
            aria-label={closeLabel}
            onClick={onClose}
            className="inline-flex size-8 shrink-0 items-center justify-center rounded-md text-[var(--vds-m3-color-on-surface-variant)] transition-colors hover:bg-[var(--vds-m3-color-surface-container)] hover:text-[var(--vds-m3-color-on-surface)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--vds-m3-color-primary)]"
          >
            <span aria-hidden="true" className="text-xl leading-none">×</span>
          </button>
        )}
      </div>
      <div className="p-5">{children}</div>
    </dialog>
  );
}
