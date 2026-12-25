import { useEffect, useId, useRef, type MouseEvent, type ReactNode, type RefObject } from "react";

export type DrawerPlacement = "left" | "right";
export type DrawerSize = "sm" | "md" | "lg";

export type DrawerProps = {
  open: boolean;
  onClose: () => void;
  title: string;
  description?: string;
  children: ReactNode;
  placement?: DrawerPlacement;
  size?: DrawerSize;
  closeLabel?: string;
  closeOnBackdrop?: boolean;
  showCloseButton?: boolean;
  initialFocusRef?: RefObject<HTMLElement | null>;
};

const sizes: Record<DrawerSize, string> = {
  sm: "sm:max-w-sm",
  md: "sm:max-w-md",
  lg: "sm:max-w-xl",
};

export function Drawer({
  open,
  onClose,
  title,
  description,
  children,
  placement = "right",
  size = "md",
  closeLabel = "Close panel",
  closeOnBackdrop = true,
  showCloseButton = true,
  initialFocusRef,
}: DrawerProps) {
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

  const placementClasses = placement === "left"
    ? "sm:left-0 sm:right-auto sm:rounded-r-xl"
    : "sm:right-0 sm:left-auto sm:rounded-l-xl";

  return (
    <dialog
      ref={ref}
      role="dialog"
      aria-labelledby={titleId}
      aria-describedby={description ? descriptionId : undefined}
      tabIndex={-1}
      onCancel={(event) => {
        event.preventDefault();
        onClose();
      }}
      onClick={handleBackdropClick}
      className="fixed inset-0 m-0 h-dvh max-h-none w-screen max-w-none overflow-hidden border-0 bg-black/40 p-0 text-[var(--vds-m3-color-on-surface)] backdrop:backdrop-blur-[2px]"
    >
      <section className={["absolute inset-x-0 bottom-0 flex max-h-[90dvh] w-full flex-col overflow-hidden rounded-t-xl border border-[var(--vds-m3-color-outline-variant)] bg-[var(--vds-m3-color-surface)] shadow-2xl sm:inset-y-0 sm:bottom-auto sm:max-h-none sm:w-full sm:rounded-none", sizes[size], placementClasses].join(" ")}>
        <header className="flex shrink-0 items-start justify-between gap-4 border-b border-[var(--vds-m3-color-outline-variant)] px-5 py-4">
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
        </header>
        <div className="min-h-0 flex-1 overflow-y-auto p-5">{children}</div>
      </section>
    </dialog>
  );
}
