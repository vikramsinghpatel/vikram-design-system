import { useEffect, useRef, type KeyboardEvent, type ReactNode } from "react";
import { cn } from "../../lib/cn";

export function Dialog({ open, onClose, title, description, children }: { open: boolean; onClose: () => void; title: string; description?: string; children: ReactNode }) {
  const ref = useRef<HTMLDialogElement>(null);
  const titleId = "ds-dialog-title";
  useEffect(() => {
    const node = ref.current;
    if (!node) return;
    if (open && !node.open) node.showModal();
    if (!open && node.open) node.close();
  }, [open]);
  return <dialog ref={ref} aria-labelledby={titleId} onCancel={(event) => { event.preventDefault(); onClose(); }} onClose={() => { if (open) onClose(); }} className="m-auto w-[min(32rem,calc(100%-2rem))] rounded-xl border border-border bg-surface p-0 text-foreground shadow-2xl backdrop:bg-black/40">
    <div className="border-b border-border px-5 py-4"><h2 id={titleId} className="text-base font-semibold">{title}</h2>{description && <p className="mt-1 text-xs text-foreground-secondary">{description}</p>}</div>
    <div className="p-5">{children}</div>
  </dialog>;
}

export function DropdownMenu({ label, items }: { label: string; items: Array<{ label: string; onSelect?: () => void; disabled?: boolean; destructive?: boolean }> }) {
  return <details className="group relative inline-block text-sm">
    <summary className="flex h-9 cursor-pointer list-none items-center gap-2 rounded-lg border border-border bg-surface px-3 text-xs font-medium hover:bg-surface-muted focus-visible:outline-2 focus-visible:outline-focus [&::-webkit-details-marker]:hidden">{label}<span aria-hidden="true" className="material-symbols-rounded text-base">expand_more</span></summary>
    <div className="absolute left-0 top-full z-30 mt-2 min-w-44 rounded-lg border border-border bg-surface p-1 shadow-xl">
      {items.map((item) => <button key={item.label} type="button" disabled={item.disabled} onClick={(event) => { item.onSelect?.(); event.currentTarget.closest("details")?.removeAttribute("open"); }} className={cn("block w-full rounded-md px-3 py-2 text-left text-xs hover:bg-surface-muted disabled:cursor-not-allowed disabled:opacity-40", item.destructive ? "text-danger" : "text-foreground")}>{item.label}</button>)}
    </div>
  </details>;
}

export function Tabs({ tabs, value, onChange }: { tabs: Array<{ label: string; value: string; content: ReactNode }>; value: string; onChange: (value: string) => void }) {
  const refs = useRef<Array<HTMLButtonElement | null>>([]);
  const activeIndex = Math.max(0, tabs.findIndex((tab) => tab.value === value));
  const handleKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
    if (!["ArrowRight", "ArrowLeft", "Home", "End"].includes(event.key)) return;
    event.preventDefault();
    const next = event.key === "Home" ? 0 : event.key === "End" ? tabs.length - 1 : (activeIndex + (event.key === "ArrowRight" ? 1 : tabs.length - 1)) % tabs.length;
    onChange(tabs[next].value);
    refs.current[next]?.focus();
  };
  return <div>
    <div role="tablist" aria-label="Content sections" onKeyDown={handleKeyDown} className="flex gap-1 border-b border-border">
      {tabs.map((tab, index) => <button ref={(node) => { refs.current[index] = node; }} key={tab.value} id={`tab-${tab.value}`} type="button" role="tab" aria-selected={value === tab.value} aria-controls={`panel-${tab.value}`} tabIndex={value === tab.value ? 0 : -1} onClick={() => onChange(tab.value)} className={cn("border-b-2 px-3 py-2.5 text-xs font-medium", value === tab.value ? "border-primary text-foreground" : "border-transparent text-foreground-secondary hover:text-foreground")}>{tab.label}</button>)}
    </div>
    {tabs.map((tab) => <div key={tab.value} id={`panel-${tab.value}`} role="tabpanel" aria-labelledby={`tab-${tab.value}`} hidden={value !== tab.value} className="py-4 text-xs text-foreground-secondary">{tab.content}</div>)}
  </div>;
}

export function Accordion({ items }: { items: Array<{ title: string; content: ReactNode }> }) {
  return <div className="divide-y divide-border rounded-lg border border-border">{items.map((item) => <details key={item.title} className="group px-4"><summary className="flex cursor-pointer list-none items-center justify-between gap-3 py-3 text-xs font-medium focus-visible:outline-2 focus-visible:outline-focus [&::-webkit-details-marker]:hidden">{item.title}<span aria-hidden="true" className="material-symbols-rounded text-base transition-transform group-open:rotate-180">expand_more</span></summary><div className="pb-4 text-xs leading-5 text-foreground-secondary">{item.content}</div></details>)}</div>;
}

export function Toast({ title, message, tone = "success" }: { title: string; message: string; tone?: "success" | "info" | "warning" | "danger" }) {
  const toneClass = { success: "border-success/30", info: "border-focus/30", warning: "border-warning/30", danger: "border-danger/30" }[tone];
  return <div role={tone === "danger" ? "alert" : "status"} aria-live={tone === "danger" ? "assertive" : "polite"} className={cn("flex max-w-sm gap-3 rounded-lg border bg-surface p-4 shadow-lg", toneClass)}>
    <span aria-hidden="true" className={cn("material-symbols-rounded text-lg", tone === "success" ? "text-success" : tone === "warning" ? "text-warning" : tone === "danger" ? "text-danger" : "text-focus")}>{tone === "success" ? "check_circle" : tone === "danger" ? "error" : "info"}</span>
    <div><p className="text-xs font-semibold text-foreground">{title}</p><p className="mt-1 text-xs leading-5 text-foreground-secondary">{message}</p></div>
  </div>;
}

export function Table<T extends Record<string, ReactNode>>({ columns, rows }: { columns: Array<{ key: keyof T; label: string }>; rows: T[] }) {
  return <div className="overflow-x-auto rounded-lg border border-border"><table className="w-full border-collapse text-left text-xs"><thead className="bg-surface-muted"><tr>{columns.map((column) => <th key={String(column.key)} scope="col" className="whitespace-nowrap px-4 py-3 font-semibold text-foreground-secondary">{column.label}</th>)}</tr></thead><tbody className="divide-y divide-border">{rows.map((row, index) => <tr key={index} className="hover:bg-surface-muted/60">{columns.map((column) => <td key={String(column.key)} className="whitespace-nowrap px-4 py-3 text-foreground">{row[column.key]}</td>)}</tr>)}</tbody></table></div>;
}

export function Pagination({ page, totalPages, onChange }: { page: number; totalPages: number; onChange: (page: number) => void }) {
  return <nav aria-label="Pagination" className="flex items-center gap-2">
    <button type="button" onClick={() => onChange(Math.max(1, page - 1))} disabled={page <= 1} className="rounded-md border border-border px-3 py-2 text-xs disabled:opacity-40">Previous</button>
    <span aria-live="polite" className="px-2 text-xs text-foreground-secondary">Page {page} of {totalPages}</span>
    <button type="button" onClick={() => onChange(Math.min(totalPages, page + 1))} disabled={page >= totalPages} className="rounded-md border border-border px-3 py-2 text-xs disabled:opacity-40">Next</button>
  </nav>;
}

export function Breadcrumbs({ items }: { items: Array<{ label: string; href?: string }> }) {
  return <nav aria-label="Breadcrumb"><ol className="flex flex-wrap items-center gap-2 text-xs">{items.map((item, index) => <li key={item.label} className="flex items-center gap-2"><span aria-hidden="true" className="text-foreground-tertiary">{index > 0 ? "/" : ""}</span>{item.href ? <a href={item.href} className="text-foreground-secondary underline-offset-4 hover:text-foreground hover:underline">{item.label}</a> : <span aria-current="page" className="font-medium text-foreground">{item.label}</span>}</li>)}</ol></nav>;
}
