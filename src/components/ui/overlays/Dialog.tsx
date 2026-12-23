import { useEffect, useId, useRef, type ReactNode } from "react";
import { cn } from "../../../lib/cn";
export function Dialog({ open, onClose, title, description, children }: { open: boolean; onClose: () => void; title: string; description?: string; children: ReactNode }) {
  const ref = useRef<HTMLDialogElement>(null);
  const id = useId();
  const titleId = `${id}-title`;
  const descriptionId = `${id}-description`;
  useEffect(() => {
    const node = ref.current;
    if (!node) return;
    if (open && !node.open) node.showModal();
    if (!open && node.open) node.close();
  }, [open]);
  return <dialog ref={ref} aria-labelledby={titleId} aria-describedby={description ? descriptionId : undefined} onCancel={(event) => { event.preventDefault(); onClose(); }} onClose={() => { if (open) onClose(); }} className="m-auto w-[min(32rem,calc(100%-2rem))] rounded-xl border border-border bg-surface p-0 text-foreground shadow-2xl backdrop:bg-black/40">
    <div className="border-b border-border px-5 py-4"><h2 id={titleId} className="text-base font-semibold">{title}</h2>{description && <p id={descriptionId} className="mt-1 text-xs text-foreground-secondary">{description}</p>}</div>
    <div className="p-5">{children}</div>
  </dialog>;
}
