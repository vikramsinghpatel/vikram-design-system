import { useEffect, useId, useMemo, useRef, useState, type FormEvent, type ReactNode } from "react";

/** A searchable, data-driven directory. Supply the record shape and its presentation. */
export type SearchableDirectoryProps<T> = {
  items: readonly T[];
  getKey: (item: T) => string;
  getSearchText: (item: T) => string;
  renderItem: (item: T) => ReactNode;
  label?: string;
  searchLabel?: string;
  searchPlaceholder?: string;
  emptyState?: ReactNode;
  className?: string;
};

export function SearchableDirectory<T>({
  items,
  getKey,
  getSearchText,
  renderItem,
  label = "Directory",
  searchLabel = "Search directory",
  searchPlaceholder = "Search…",
  emptyState = "No matching results.",
  className = "",
}: SearchableDirectoryProps<T>) {
  const searchId = useId();
  const [query, setQuery] = useState("");
  const filtered = useMemo(() => {
    const normalized = query.trim().toLocaleLowerCase();
    if (!normalized) return items;
    return items.filter((item) =>
      getSearchText(item).toLocaleLowerCase().includes(normalized),
    );
  }, [getSearchText, items, query]);

  return (
    <section className={className} aria-label={label}>
      <label className="mb-2 block text-sm font-medium" htmlFor={searchId}>
        {searchLabel}
      </label>
      <input
        id={searchId}
        type="search"
        value={query}
        onChange={(event) => setQuery(event.target.value)}
        placeholder={searchPlaceholder}
        className="mb-3 w-full rounded-md border border-[var(--vds-color-border)] bg-[var(--vds-color-surface)] px-3 py-2 text-sm text-[var(--vds-color-foreground)] outline-none focus-visible:ring-2 focus-visible:ring-[var(--vds-color-focus)]"
      />
      <p className="mb-2 text-xs text-[var(--vds-color-foreground-secondary)]" aria-live="polite">
        {filtered.length} {filtered.length === 1 ? "result" : "results"}
      </p>
      {filtered.length ? (
        <ul className="divide-y divide-[var(--vds-color-border)]">
          {filtered.map((item) => <li key={getKey(item)}>{renderItem(item)}</li>)}
        </ul>
      ) : (
        <div className="rounded-md border border-dashed border-[var(--vds-color-border)] p-4 text-sm text-[var(--vds-color-foreground-secondary)]">
          {emptyState}
        </div>
      )}
    </section>
  );
}

export type BulkSelectionAction<T> = {
  id: string;
  label: string;
  onAction: (selectedItems: readonly T[]) => void;
  destructive?: boolean;
  disabled?: boolean;
};

export type BulkSelectionListProps<T> = {
  items: readonly T[];
  getKey: (item: T) => string;
  renderItem: (item: T, selected: boolean) => ReactNode;
  actions: readonly BulkSelectionAction<T>[];
  label?: string;
  emptyState?: ReactNode;
  className?: string;
};

/** A selectable list with explicit, consumer-owned bulk actions. */
export function BulkSelectionList<T>({
  items,
  getKey,
  renderItem,
  actions,
  label = "Selectable items",
  emptyState = "There are no items to display.",
  className = "",
}: BulkSelectionListProps<T>) {
  const [selectedKeys, setSelectedKeys] = useState<Set<string>>(() => new Set());
  const visibleKeys = useMemo(() => items.map(getKey), [getKey, items]);
  useEffect(() => {
    const availableKeys = new Set(visibleKeys);
    setSelectedKeys((current) => {
      const next = new Set([...current].filter((key) => availableKeys.has(key)));
      return next.size === current.size ? current : next;
    });
  }, [visibleKeys]);
  const selectedItems = items.filter((item) => selectedKeys.has(getKey(item)));
  const allSelected = visibleKeys.length > 0 && visibleKeys.every((key) => selectedKeys.has(key));

  const toggleAll = () => {
    setSelectedKeys((current) => {
      const next = new Set(current);
      if (allSelected) visibleKeys.forEach((key) => next.delete(key));
      else visibleKeys.forEach((key) => next.add(key));
      return next;
    });
  };

  const toggleOne = (key: string) => {
    setSelectedKeys((current) => {
      const next = new Set(current);
      if (next.has(key)) next.delete(key);
      else next.add(key);
      return next;
    });
  };

  const runAction = (action: BulkSelectionAction<T>) => {
    action.onAction(selectedItems);
    setSelectedKeys(new Set());
  };

  return (
    <section className={className} aria-label={label}>
      {items.length === 0 ? (
        <div className="rounded-md border border-dashed border-[var(--vds-color-border)] p-4 text-sm text-[var(--vds-color-foreground-secondary)]">
          {emptyState}
        </div>
      ) : (
        <>
          <div className="mb-3 flex flex-wrap items-center gap-3">
            <label className="flex items-center gap-2 text-sm">
              <input type="checkbox" checked={allSelected} onChange={toggleAll} />
              Select all
            </label>
            <span className="text-xs text-[var(--vds-color-foreground-secondary)]" aria-live="polite">
              {selectedItems.length} selected
            </span>
            {selectedItems.length > 0 && (
              <div className="ml-auto flex flex-wrap gap-2" aria-label="Bulk actions">
                {actions.map((action) => (
                  <button
                    key={action.id}
                    type="button"
                    disabled={action.disabled}
                    onClick={() => runAction(action)}
                    className={`rounded-md border px-3 py-1.5 text-xs font-medium disabled:cursor-not-allowed disabled:opacity-50 ${action.destructive ? "border-[var(--vds-color-danger)] text-[var(--vds-color-danger)]" : "border-[var(--vds-color-border)]"}`}
                  >
                    {action.label}
                  </button>
                ))}
              </div>
            )}
          </div>
          <ul className="divide-y divide-[var(--vds-color-border)]">
            {items.map((item) => {
              const key = getKey(item);
              const selected = selectedKeys.has(key);
              return (
                <li key={key} className="flex items-start gap-3 py-3">
                  <input
                    type="checkbox"
                    checked={selected}
                    onChange={() => toggleOne(key)}
                    aria-label={`Select item ${key}`}
                    className="mt-1"
                  />
                  <div className="min-w-0 flex-1">{renderItem(item, selected)}</div>
                </li>
              );
            })}
          </ul>
        </>
      )}
    </section>
  );
}

export type ProductCatalogueProps<T> = {
  products: readonly T[];
  getKey: (product: T) => string;
  getName: (product: T) => string;
  getSearchText: (product: T) => string;
  getCategory?: (product: T) => string;
  renderProduct: (product: T) => ReactNode;
  onAddToCart: (product: T) => void;
  label?: string;
  searchPlaceholder?: string;
  addActionLabel?: string;
  emptyState?: ReactNode;
  className?: string;
};

/** A customer-facing catalogue with search, category filtering and consumer-owned cart handling. */
export function ProductCatalogue<T>({
  products,
  getKey,
  getName,
  getSearchText,
  getCategory,
  renderProduct,
  onAddToCart,
  label = "Product catalogue",
  searchPlaceholder = "Search products…",
  addActionLabel = "Add to cart",
  emptyState = "No products match your search.",
  className = "",
}: ProductCatalogueProps<T>) {
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState("all");
  const categories = useMemo(
    () => Array.from(new Set(products.map((product) => getCategory?.(product)).filter((value): value is string => Boolean(value)))),
    [getCategory, products],
  );
  const visible = products.filter((product) => {
    const matchesQuery = getSearchText(product).toLocaleLowerCase().includes(query.trim().toLocaleLowerCase());
    const matchesCategory = category === "all" || getCategory?.(product) === category;
    return matchesQuery && matchesCategory;
  });

  return (
    <section className={className} aria-label={label}>
      <div className="mb-4 grid gap-3 sm:grid-cols-[minmax(0,1fr)_12rem]">
        <label className="block text-sm font-medium">
          Search products
          <input
            type="search"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder={searchPlaceholder}
            className="mt-1 block w-full rounded-md border border-[var(--vds-color-border)] bg-[var(--vds-color-surface)] px-3 py-2 text-sm outline-none focus-visible:ring-2 focus-visible:ring-[var(--vds-color-focus)]"
          />
        </label>
        {categories.length > 0 && (
          <label className="block text-sm font-medium">
            Category
            <select
              value={category}
              onChange={(event) => setCategory(event.target.value)}
              className="mt-1 block w-full rounded-md border border-[var(--vds-color-border)] bg-[var(--vds-color-surface)] px-3 py-2 text-sm"
            >
              <option value="all">All categories</option>
              {categories.map((item) => <option key={item} value={item}>{item}</option>)}
            </select>
          </label>
        )}
      </div>
      <p className="mb-3 text-xs text-[var(--vds-color-foreground-secondary)]" aria-live="polite">
        {visible.length} of {products.length} products
      </p>
      {visible.length ? (
        <ul className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {visible.map((product) => (
            <li key={getKey(product)} className="flex min-w-0 flex-col rounded-lg border border-[var(--vds-color-border)] p-3">
              <div className="min-w-0 flex-1">{renderProduct(product)}</div>
              <button
                type="button"
                onClick={() => onAddToCart(product)}
                aria-label={`${addActionLabel}: ${getName(product)}`}
                className="mt-3 w-full rounded-md bg-[var(--vds-color-primary)] px-3 py-2 text-sm font-medium text-[var(--vds-color-on-primary)] hover:opacity-90 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--vds-color-focus)]"
              >
                {addActionLabel}
              </button>
            </li>
          ))}
        </ul>
      ) : (
        <div className="rounded-md border border-dashed border-[var(--vds-color-border)] p-5 text-sm text-[var(--vds-color-foreground-secondary)]">
          {emptyState}
        </div>
      )}
    </section>
  );
}


export type DataTableColumn<T> = {
  id: string;
  header: ReactNode;
  renderCell: (row: T) => ReactNode;
  getSortValue?: (row: T) => string | number;
  align?: "left" | "center" | "right";
  sortable?: boolean;
};

export type DataTableProps<T> = {
  rows: readonly T[];
  columns: readonly DataTableColumn<T>[];
  getRowKey: (row: T) => string;
  getSearchText?: (row: T) => string;
  caption: string;
  pageSize?: number;
  emptyState?: ReactNode;
  className?: string;
};

/** Tabular records with optional search, sorting and pagination. */
export function DataTable<T>({
  rows, columns, getRowKey, getSearchText, caption, pageSize = 10,
  emptyState = "No records found.", className = "",
}: DataTableProps<T>) {
  const searchId = useId();
  const [query, setQuery] = useState("");
  const [sort, setSort] = useState<{ id: string; direction: "asc" | "desc" } | null>(null);
  const [page, setPage] = useState(1);
  const filteredRows = useMemo(() => {
    const normalized = query.trim().toLocaleLowerCase();
    const filtered = normalized && getSearchText
      ? rows.filter((row) => getSearchText(row).toLocaleLowerCase().includes(normalized))
      : [...rows];
    if (!sort) return filtered;
    const column = columns.find((item) => item.id === sort.id);
    if (!column?.getSortValue) return filtered;
    return [...filtered].sort((a, b) => {
      const left = column.getSortValue!(a);
      const right = column.getSortValue!(b);
      const comparison = typeof left === "number" && typeof right === "number"
        ? left - right
        : String(left).localeCompare(String(right), undefined, { numeric: true, sensitivity: "base" });
      return sort.direction === "asc" ? comparison : -comparison;
    });
  }, [columns, getSearchText, query, rows, sort]);
  const safePageSize = Math.max(1, Math.floor(pageSize));
  const pageCount = Math.max(1, Math.ceil(filteredRows.length / safePageSize));
  const currentPage = Math.min(page, pageCount);
  const pageRows = filteredRows.slice((currentPage - 1) * safePageSize, currentPage * safePageSize);

  return (
    <section className={className}>
      {getSearchText && (
        <div className="mb-3">
          <label htmlFor={searchId} className="mb-1 block text-sm font-medium">Search records</label>
          <input id={searchId} type="search" value={query}
            onChange={(event) => { setQuery(event.target.value); setPage(1); }}
            placeholder="Search…"
            className="w-full rounded-md border border-[var(--vds-color-border)] bg-[var(--vds-color-surface)] px-3 py-2 text-sm outline-none focus-visible:ring-2 focus-visible:ring-[var(--vds-color-focus)]" />
        </div>
      )}
      <div className="overflow-x-auto rounded-lg border border-[var(--vds-color-border)]">
        <table className="w-full border-collapse text-sm">
          <caption className="sr-only">{caption}</caption>
          <thead className="bg-[var(--vds-color-surface-muted)]">
            <tr>{columns.map((column) => {
              const active = sort?.id === column.id;
              const direction = active ? sort.direction : undefined;
              return (
                <th key={column.id} scope="col"
                  aria-sort={column.sortable && active ? (direction === "asc" ? "ascending" : "descending") : column.sortable ? "none" : undefined}
                  className={"px-3 py-2.5 text-xs font-semibold text-[var(--vds-color-foreground-secondary)] " + (column.align === "right" ? "text-right" : column.align === "center" ? "text-center" : "text-left")}>
                  {column.sortable && column.getSortValue ? (
                    <button type="button" onClick={() => {
                      setSort((value) => value?.id === column.id
                        ? { id: column.id, direction: value.direction === "asc" ? "desc" : "asc" }
                        : { id: column.id, direction: "asc" });
                      setPage(1);
                    }} className="inline-flex items-center gap-1 rounded-sm hover:text-[var(--vds-color-foreground)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--vds-color-focus)]">
                      {column.header}<span aria-hidden="true">{active ? (direction === "asc" ? "↑" : "↓") : "↕"}</span>
                    </button>
                  ) : column.header}
                </th>
              );
            })}</tr>
          </thead>
          <tbody className="divide-y divide-[var(--vds-color-border)]">
            {pageRows.map((row) => <tr key={getRowKey(row)} className="hover:bg-[var(--vds-color-surface-hover)]">
              {columns.map((column) => <td key={column.id}
                className={"px-3 py-3 " + (column.align === "right" ? "text-right" : column.align === "center" ? "text-center" : "text-left")}>
                {column.renderCell(row)}
              </td>)}
            </tr>)}
            {pageRows.length === 0 && <tr><td colSpan={Math.max(1, columns.length)} className="p-5 text-center text-sm text-[var(--vds-color-foreground-secondary)]">{emptyState}</td></tr>}
          </tbody>
        </table>
      </div>
      <div className="mt-3 flex flex-wrap items-center justify-between gap-3">
        <p className="text-xs text-[var(--vds-color-foreground-secondary)]" aria-live="polite">
          {filteredRows.length === 0 ? "No records" : "Showing " + ((currentPage - 1) * safePageSize + 1) + "–" + Math.min(currentPage * safePageSize, filteredRows.length) + " of " + filteredRows.length}
        </p>
        <div className="flex items-center gap-2">
          <button type="button" disabled={currentPage <= 1} onClick={() => setPage(Math.max(1, currentPage - 1))} className="rounded-md border border-[var(--vds-color-border)] px-3 py-1.5 text-xs focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--vds-color-focus)] disabled:opacity-50">Previous</button>
          <span className="text-xs tabular-nums" aria-label={"Page " + currentPage + " of " + pageCount}>{currentPage} / {pageCount}</span>
          <button type="button" disabled={currentPage >= pageCount} onClick={() => setPage(Math.min(pageCount, currentPage + 1))} className="rounded-md border border-[var(--vds-color-border)] px-3 py-1.5 text-xs focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--vds-color-focus)] disabled:opacity-50">Next</button>
        </div>
      </div>
    </section>
  );
}

export type ApprovalStatusTone = "neutral" | "success" | "warning" | "danger";
export type ApprovalDecision<D extends string> = {
  id: D;
  label: string;
  tone?: "default" | "danger" | "quiet";
  disabled?: boolean;
};
export type ApprovalWorkflowCardProps<T, D extends string> = {
  request: T;
  title: string;
  status: string;
  statusTone?: ApprovalStatusTone;
  summary?: ReactNode;
  details?: ReactNode;
  decisions: readonly ApprovalDecision<D>[];
  onDecision: (request: T, decision: D) => void;
  className?: string;
};

/** Review card for explicit approval decisions; persistence remains consumer-owned. */
export function ApprovalWorkflowCard<T, D extends string>({
  request, title, status, statusTone = "warning", summary, details,
  decisions, onDecision, className = "",
}: ApprovalWorkflowCardProps<T, D>) {
  const toneClass: Record<ApprovalStatusTone, string> = {
    neutral: "bg-[var(--vds-color-surface-muted)] text-[var(--vds-color-foreground-secondary)]",
    success: "bg-[var(--vds-color-success)] text-[var(--vds-color-on-success)]",
    warning: "bg-[var(--vds-color-warning)] text-[var(--vds-color-on-warning)]",
    danger: "bg-[var(--vds-color-danger)] text-[var(--vds-color-on-danger)]",
  };
  return (
    <article className={"rounded-lg border border-[var(--vds-color-border)] bg-[var(--vds-color-surface)] p-4 " + className}>
      <div className="flex flex-wrap items-start justify-between gap-3">
        <h3 className="text-sm font-semibold text-[var(--vds-color-foreground)]">{title}</h3>
        <span className={"inline-flex rounded-full px-2.5 py-1 text-xs font-medium " + toneClass[statusTone]} role="status">{status}</span>
      </div>
      {summary && <div className="mt-3 text-sm text-[var(--vds-color-foreground-secondary)]">{summary}</div>}
      {details && <div className="mt-4 border-t border-[var(--vds-color-border)] pt-3">{details}</div>}
      {decisions.length > 0 && <div className="mt-4 flex flex-wrap gap-2" aria-label="Approval decisions">
        {decisions.map((decision) => <button key={decision.id} type="button" disabled={decision.disabled}
          onClick={() => onDecision(request, decision.id)}
          className={"rounded-md border px-3 py-2 text-sm font-medium disabled:cursor-not-allowed disabled:opacity-50 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--vds-color-focus)] " +
            (decision.tone === "danger" ? "border-[var(--vds-color-danger)] text-[var(--vds-color-danger)]" : decision.tone === "quiet" ? "border-transparent text-[var(--vds-color-foreground-secondary)]" : "border-[var(--vds-color-border)] text-[var(--vds-color-foreground)]")}>
          {decision.label}
        </button>)}
      </div>}
    </article>
  );
}


export type ListDetailProps<T> = {
  items: readonly T[];
  getKey: (item: T) => string;
  getSearchText?: (item: T) => string;
  renderListItem: (item: T, selected: boolean) => ReactNode;
  renderDetail: (item: T) => ReactNode;
  selectedKey?: string;
  defaultSelectedKey?: string;
  onSelectionChange?: (item: T) => void;
  label?: string;
  listLabel?: string;
  detailLabel?: string;
  searchPlaceholder?: string;
  emptyList?: ReactNode;
  emptyDetail?: ReactNode;
  className?: string;
};

/** Master/detail workspace: selecting a record updates a dedicated detail panel. */
export function ListDetail<T>({
  items,
  getKey,
  getSearchText,
  renderListItem,
  renderDetail,
  selectedKey,
  defaultSelectedKey,
  onSelectionChange,
  label = "Records",
  listLabel = "Record list",
  detailLabel = "Record details",
  searchPlaceholder = "Search records…",
  emptyList = "No records to display.",
  emptyDetail = "Select a record to view its details.",
  className = "",
}: ListDetailProps<T>) {
  const searchId = useId();
  const [query, setQuery] = useState("");
  const [internalKey, setInternalKey] = useState(defaultSelectedKey ?? (items[0] ? getKey(items[0]) : ""));
  const filteredItems = useMemo(() => {
    const normalized = query.trim().toLocaleLowerCase();
    if (!normalized || !getSearchText) return items;
    return items.filter((item) => getSearchText(item).toLocaleLowerCase().includes(normalized));
  }, [getSearchText, items, query]);
  const activeKey = selectedKey === undefined ? internalKey : selectedKey;
  const selectedItem = filteredItems.find((item) => getKey(item) === activeKey) ?? filteredItems[0];

  const selectItem = (item: T) => {
    if (selectedKey === undefined) setInternalKey(getKey(item));
    onSelectionChange?.(item);
  };

  return (
    <section className={"grid min-w-0 overflow-hidden rounded-lg border border-[var(--vds-color-border)] bg-[var(--vds-color-surface)] md:grid-cols-[minmax(13rem,0.8fr)_minmax(0,1.6fr)] " + className} aria-label={label}>
      <div className="min-w-0 border-b border-[var(--vds-color-border)] md:border-b-0 md:border-r">
        <div className="border-b border-[var(--vds-color-border)] p-3">
          {getSearchText && (
            <label htmlFor={searchId} className="block text-xs font-medium">
              Search
              <input id={searchId} type="search" value={query} onChange={(event) => setQuery(event.target.value)}
                placeholder={searchPlaceholder}
                className="mt-1 w-full rounded-md border border-[var(--vds-color-border)] bg-[var(--vds-color-surface)] px-3 py-2 text-sm outline-none focus-visible:ring-2 focus-visible:ring-[var(--vds-color-focus)]" />
            </label>
          )}
          <p className="mt-2 text-xs text-[var(--vds-color-foreground-secondary)]" aria-live="polite">{filteredItems.length} records</p>
        </div>
        {filteredItems.length ? (
          <ul aria-label={listLabel} className="max-h-[32rem] divide-y divide-[var(--vds-color-border)] overflow-y-auto">
            {filteredItems.map((item) => {
              const key = getKey(item);
              const selected = selectedItem ? getKey(selectedItem) === key : false;
              return <li key={key}>
                <button type="button" aria-pressed={selected} onClick={() => selectItem(item)}
                  className={"w-full px-3 py-3 text-left transition-colors hover:bg-[var(--vds-color-surface-hover)] focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-[var(--vds-color-focus)] " + (selected ? "bg-[var(--vds-color-surface-selected)]" : "")}>
                  {renderListItem(item, selected)}
                </button>
              </li>;
            })}
          </ul>
        ) : (
          <div className="p-4 text-sm text-[var(--vds-color-foreground-secondary)]">{emptyList}</div>
        )}
      </div>
      <section aria-label={detailLabel} aria-live="polite" className="min-w-0 p-4">
        {selectedItem ? renderDetail(selectedItem) : <div className="flex min-h-48 items-center justify-center text-center text-sm text-[var(--vds-color-foreground-secondary)]">{emptyDetail}</div>}
      </section>
    </section>
  );
}

export type NotificationRecord = {
  id: string;
  title: string;
  unread: boolean;
  description?: ReactNode;
  timestamp?: ReactNode;
  category?: string;
};

export type NotificationInboxProps<T extends NotificationRecord> = {
  items: readonly T[];
  getKey?: (item: T) => string;
  onMarkRead: (item: T) => void;
  onMarkAllRead: (unreadItems: readonly T[]) => void;
  onActivate?: (item: T) => void;
  renderDescription?: (item: T) => ReactNode;
  emptyState?: ReactNode;
  className?: string;
};

/** Notification inbox with unread filtering and consumer-owned read/activation actions. */
export function NotificationInbox<T extends NotificationRecord>({
  items,
  getKey = (item) => item.id,
  onMarkRead,
  onMarkAllRead,
  onActivate,
  renderDescription,
  emptyState = "You're all caught up.",
  className = "",
}: NotificationInboxProps<T>) {
  const [filter, setFilter] = useState<"all" | "unread">("all");
  const unreadItems = items.filter((item) => item.unread);
  const visibleItems = filter === "unread" ? unreadItems : items;

  return (
    <section className={"overflow-hidden rounded-lg border border-[var(--vds-color-border)] bg-[var(--vds-color-surface)] " + className} aria-label="Notification inbox">
      <header className="flex flex-wrap items-center justify-between gap-3 border-b border-[var(--vds-color-border)] p-3">
        <div>
          <h2 className="text-sm font-semibold">Notifications</h2>
          <p className="mt-0.5 text-xs text-[var(--vds-color-foreground-secondary)]" aria-live="polite">{unreadItems.length} unread</p>
        </div>
        <button type="button" disabled={unreadItems.length === 0} onClick={() => onMarkAllRead(unreadItems)}
          className="rounded-md px-2 py-1.5 text-xs font-medium text-[var(--vds-color-foreground-secondary)] hover:bg-[var(--vds-color-surface-hover)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--vds-color-focus)] disabled:cursor-not-allowed disabled:opacity-50">
          Mark all as read
        </button>
      </header>
      <div className="flex gap-1 border-b border-[var(--vds-color-border)] px-3 pt-2">
        {(["all", "unread"] as const).map((value) => (
          <button key={value} type="button" aria-pressed={filter === value} onClick={() => setFilter(value)}
            className={"rounded-t-md border-b-2 px-3 py-2 text-xs font-medium capitalize focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-[var(--vds-color-focus)] " + (filter === value ? "border-[var(--vds-color-primary)] text-[var(--vds-color-foreground)]" : "border-transparent text-[var(--vds-color-foreground-secondary)]")}>
            {value}{value === "unread" ? " (" + unreadItems.length + ")" : ""}
          </button>
        ))}
      </div>
      {visibleItems.length ? (
        <ul className="divide-y divide-[var(--vds-color-border)]">
          {visibleItems.map((item) => (
            <li key={getKey(item)} className={"flex items-start gap-3 p-3 " + (item.unread ? "bg-[var(--vds-color-surface-selected)]" : "")}>
              <span aria-hidden="true" className={"mt-1 size-2 shrink-0 rounded-full " + (item.unread ? "bg-[var(--vds-color-primary)]" : "bg-transparent")} />
              <div className="min-w-0 flex-1">
                {onActivate ? (
                  <button type="button" onClick={() => onActivate(item)} className="text-left text-sm font-medium hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--vds-color-focus)]">{item.title}</button>
                ) : <p className="text-sm font-medium">{item.title}</p>}
                {(renderDescription ? renderDescription(item) : item.description) && <div className="mt-1 text-xs text-[var(--vds-color-foreground-secondary)]">{renderDescription ? renderDescription(item) : item.description}</div>}
                {item.timestamp && <p className="mt-1 text-xs text-[var(--vds-color-foreground-tertiary)]">{item.timestamp}</p>}
              </div>
              {item.unread && <button type="button" onClick={() => onMarkRead(item)} aria-label={"Mark " + item.title + " as read"}
                className="shrink-0 rounded-md px-2 py-1 text-xs font-medium text-[var(--vds-color-foreground-secondary)] hover:bg-[var(--vds-color-surface-hover)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--vds-color-focus)]">Mark read</button>}
            </li>
          ))}
        </ul>
      ) : <div className="p-6 text-center text-sm text-[var(--vds-color-foreground-secondary)]">{emptyState}</div>}
    </section>
  );
}


export type MultiStepFormStep = {
  id: string;
  title: string;
  description?: ReactNode;
  content: ReactNode;
};

export type MultiStepFormProps = {
  steps: readonly MultiStepFormStep[];
  onComplete: () => void | Promise<void>;
  validateStep?: (step: MultiStepFormStep, index: number) => boolean | Promise<boolean>;
  onStepChange?: (step: MultiStepFormStep, index: number) => void;
  nextLabel?: string;
  backLabel?: string;
  completeLabel?: string;
  validationMessage?: ReactNode;
  className?: string;
};

/** Sequential form flow with async step validation and consumer-owned submission. */
export function MultiStepForm({
  steps,
  onComplete,
  validateStep,
  onStepChange,
  nextLabel = "Continue",
  backLabel = "Back",
  completeLabel = "Complete",
  validationMessage,
  className = "",
}: MultiStepFormProps) {
  const [stepIndex, setStepIndex] = useState(0);
  const stepHeadingRef = useRef<HTMLHeadingElement>(null);
  const previousStepIndex = useRef(stepIndex);
  const [busy, setBusy] = useState(false);
  const [localError, setLocalError] = useState("");
  const step = steps[stepIndex];
  const isLastStep = stepIndex === steps.length - 1;

  useEffect(() => {
    if (previousStepIndex.current !== stepIndex) {
      previousStepIndex.current = stepIndex;
      stepHeadingRef.current?.focus();
    }
  }, [stepIndex]);

  const submit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!step || busy) return;
    setBusy(true);
    setLocalError("");
    try {
      const valid = validateStep ? await validateStep(step, stepIndex) : true;
      if (!valid) {
        setLocalError("Please review this step before continuing.");
        return;
      }
      if (isLastStep) {
        await onComplete();
      } else {
        const nextIndex = stepIndex + 1;
        setStepIndex(nextIndex);
        onStepChange?.(steps[nextIndex], nextIndex);
      }
    } catch (error) {
      setLocalError(error instanceof Error ? error.message : "Unable to continue. Please try again.");
    } finally {
      setBusy(false);
    }
  };

  const goBack = () => {
    if (busy || stepIndex === 0) return;
    const previousIndex = stepIndex - 1;
    setStepIndex(previousIndex);
    setLocalError("");
    onStepChange?.(steps[previousIndex], previousIndex);
  };

  if (!steps.length) {
    return <section className={className} aria-label="Multi-step form">No steps have been configured.</section>;
  }

  return (
    <section className={"w-full rounded-lg border border-[var(--vds-color-border)] bg-[var(--vds-color-surface)] p-4 sm:p-6 " + className} aria-label="Multi-step form">
      <ol className="mb-6 flex items-center gap-2" aria-label="Form progress">
        {steps.map((item, index) => (
          <li key={item.id} className="flex min-w-0 flex-1 items-center gap-2">
            <span aria-current={index === stepIndex ? "step" : undefined}
              className={"grid size-7 shrink-0 place-items-center rounded-full text-xs font-semibold " + (index < stepIndex ? "bg-[var(--vds-color-primary)] text-[var(--vds-color-on-primary)]" : index === stepIndex ? "border-2 border-[var(--vds-color-primary)] text-[var(--vds-color-foreground)]" : "bg-[var(--vds-color-surface-muted)] text-[var(--vds-color-foreground-secondary)]")}>
              {index + 1}
            </span>
            <span className={"hidden truncate text-xs sm:block " + (index === stepIndex ? "font-semibold text-[var(--vds-color-foreground)]" : "text-[var(--vds-color-foreground-secondary)]")}>{item.title}</span>
            {index < steps.length - 1 && <span aria-hidden="true" className="h-px min-w-2 flex-1 bg-[var(--vds-color-border)]" />}
          </li>
        ))}
      </ol>
      <form onSubmit={submit}>
        <header className="mb-5">
          <p className="text-xs text-[var(--vds-color-foreground-secondary)]">Step {stepIndex + 1} of {steps.length}</p>
          <h2 ref={stepHeadingRef} tabIndex={-1} className="mt-1 text-lg font-semibold text-[var(--vds-color-foreground)] focus:outline-none">{step.title}</h2>
          {step.description && <div className="mt-1 text-sm text-[var(--vds-color-foreground-secondary)]">{step.description}</div>}
        </header>
        <div>{step.content}</div>
        {(localError || validationMessage) && (
          <div className="mt-4 rounded-md border border-[var(--vds-color-danger)] p-3 text-sm text-[var(--vds-color-danger)]" role="alert">
            {validationMessage ?? localError}
          </div>
        )}
        <footer className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-[var(--vds-color-border)] pt-4">
          <button type="button" onClick={goBack} disabled={stepIndex === 0 || busy}
            className="rounded-md border border-[var(--vds-color-border)] px-4 py-2 text-sm font-medium disabled:cursor-not-allowed disabled:opacity-50 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--vds-color-focus)]">
            {backLabel}
          </button>
          <button type="submit" disabled={busy}
            className="rounded-md bg-[var(--vds-color-primary)] px-4 py-2 text-sm font-semibold text-[var(--vds-color-on-primary)] disabled:cursor-not-allowed disabled:opacity-50 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--vds-color-focus)]">
            {busy ? "Please wait…" : isLastStep ? completeLabel : nextLabel}
          </button>
        </footer>
      </form>
    </section>
  );
}
