import { useId, useMemo, useState, type ReactNode } from "react";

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
  const visibleKeys = items.map(getKey);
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
