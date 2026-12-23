export function Pagination({ page, totalPages, onChange }: { page: number; totalPages: number; onChange: (page: number) => void }) {
  return <nav aria-label="Pagination" className="flex items-center gap-2">
    <button type="button" onClick={() => onChange(Math.max(1, page - 1))} disabled={page <= 1} className="rounded-md border border-border px-3 py-2 text-xs disabled:opacity-40">Previous</button>
    <span aria-live="polite" className="px-2 text-xs text-foreground-secondary">Page {page} of {totalPages}</span>
    <button type="button" onClick={() => onChange(Math.min(totalPages, page + 1))} disabled={page >= totalPages} className="rounded-md border border-border px-3 py-2 text-xs disabled:opacity-40">Next</button>
  </nav>;
}
