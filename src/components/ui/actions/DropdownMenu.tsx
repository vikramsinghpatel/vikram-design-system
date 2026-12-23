import { cn } from "../../../lib/cn";
export function DropdownMenu({ label, items }: { label: string; items: Array<{ label: string; onSelect?: () => void; disabled?: boolean; destructive?: boolean }> }) {
  return <details className="group relative inline-block text-sm">
    <summary className="flex h-9 cursor-pointer list-none items-center gap-2 rounded-lg border border-border bg-surface px-3 text-xs font-medium hover:bg-surface-muted focus-visible:outline-2 focus-visible:outline-focus [&::-webkit-details-marker]:hidden">{label}<span aria-hidden="true" className="material-symbols-rounded text-base">expand_more</span></summary>
    <div className="absolute left-0 top-full z-30 mt-2 min-w-44 rounded-lg border border-border bg-surface p-1 shadow-xl">
      {items.map((item) => <button key={item.label} type="button" disabled={item.disabled} onClick={(event) => { item.onSelect?.(); event.currentTarget.closest("details")?.removeAttribute("open"); }} className={cn("block w-full rounded-md px-3 py-2 text-left text-xs hover:bg-surface-muted disabled:cursor-not-allowed disabled:opacity-40", item.destructive ? "text-danger" : "text-foreground")}>{item.label}</button>)}
    </div>
  </details>;
}
