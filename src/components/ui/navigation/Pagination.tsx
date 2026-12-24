import { cn } from "../../../lib/cn";

export type PaginationProps = {
  page: number;
  totalPages: number;
  onChange: (page: number) => void;
  className?: string;
};

export function Pagination({
  page,
  totalPages,
  onChange,
  className,
}: PaginationProps) {
  const pageCount = Math.max(1, Number.isFinite(totalPages) ? Math.floor(totalPages) : 1);
  const requestedPage = Number.isFinite(page) ? Math.floor(page) : 1;
  const currentPage = Math.min(pageCount, Math.max(1, requestedPage));

  const goToPage = (nextPage: number) => {
    if (nextPage !== currentPage) onChange(nextPage);
  };

  return (
    <nav aria-label="Pagination" className={cn("flex items-center gap-2", className)}>
      <button
        type="button"
        onClick={() => goToPage(currentPage - 1)}
        disabled={currentPage <= 1}
        aria-label="Go to previous page"
        className="rounded-md border border-border px-3 py-2 text-xs transition-colors hover:bg-surface-muted focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus disabled:cursor-not-allowed disabled:opacity-40"
      >
        Previous
      </button>
      <span aria-live="polite" aria-atomic="true" className="px-2 text-xs text-foreground-secondary">
        Page {currentPage} of {pageCount}
      </span>
      <button
        type="button"
        onClick={() => goToPage(currentPage + 1)}
        disabled={currentPage >= pageCount}
        aria-label="Go to next page"
        className="rounded-md border border-border px-3 py-2 text-xs transition-colors hover:bg-surface-muted focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus disabled:cursor-not-allowed disabled:opacity-40"
      >
        Next
      </button>
    </nav>
  );
}
