import { useMemo, useState, type Key, type ReactNode } from "react";
import { ChevronDown, ChevronUp, ChevronsUpDown } from "lucide-react";
import { cn } from "../../../lib/cn";

export type DataTableColumn<T> = {
  key: keyof T;
  label: string;
  sortable?: boolean;
  align?: "left" | "center" | "right";
  render?: (row: T, index: number) => ReactNode;
};
export type DataTableProps<T extends object> = {
  columns: DataTableColumn<T>[];
  rows: T[];
  caption?: string;
  ariaLabel?: string;
  emptyMessage?: ReactNode;
  getRowKey?: (row: T, index: number) => Key;
  rowSelection?: { selectedKeys: Key[]; onChange: (keys: Key[]) => void; getKey: (row: T, index: number) => Key };
  onRowClick?: (row: T) => void;
  className?: string;
};

export function DataTable<T extends object>({
  columns, rows, caption, ariaLabel, emptyMessage = "No results found.", getRowKey,
  rowSelection, onRowClick, className,
}: DataTableProps<T>) {
  const [sort, setSort] = useState<{ key: keyof T; direction: "asc" | "desc" } | null>(null);
  const sortedRows = useMemo(() => {
    if (!sort) return rows;
    return [...rows].sort((a, b) => {
      const left = a[sort.key];
      const right = b[sort.key];
      const result = typeof left === "number" && typeof right === "number"
        ? left - right
        : String(left ?? "").localeCompare(String(right ?? ""), undefined, { numeric: true, sensitivity: "base" });
      return sort?.direction === "asc" ? result : -result;
    });
  }, [rows, sort]);
  const allSelected = !!rowSelection && rows.length > 0 && rows.every((row, index) => rowSelection.selectedKeys.includes(rowSelection.getKey(row, index)));
  const toggleAll = () => {
    if (!rowSelection) return;
    rowSelection.onChange(allSelected ? [] : rows.map((row, index) => rowSelection.getKey(row, index)));
  };
  return (
    <div className={cn("min-w-0 overflow-x-auto rounded-lg border border-[var(--vds-m3-color-outline-variant)]", className)}>
      <table aria-label={caption ? undefined : ariaLabel ?? "Data table"} className="w-full border-collapse text-left text-sm">
        {caption && <caption className="sr-only">{caption}</caption>}
        <thead className="bg-[var(--vds-m3-color-surface-container)]">
          <tr>
            {rowSelection && <th scope="col" className="w-12 px-3 py-3"><input type="checkbox" aria-label="Select all rows" checked={allSelected} onChange={toggleAll} className="size-4 accent-[var(--vds-m3-color-primary)]" /></th>}
            {columns.map((column) => {
              const active = sort?.key === column.key;
              return <th key={String(column.key)} scope="col" aria-sort={active ? (sort?.direction === "asc" ? "ascending" : "descending") : column.sortable ? "none" : undefined}
                className={cn("whitespace-nowrap px-4 py-3 font-semibold text-[var(--vds-m3-color-on-surface-variant)]", column.align === "right" && "text-right", column.align === "center" && "text-center")}>
                {column.sortable ? <button type="button" onClick={() => setSort((current) => current?.key === column.key ? { key: column.key, direction: current.direction === "asc" ? "desc" : "asc" } : { key: column.key, direction: "asc" })}
                  className="inline-flex items-center gap-1.5 rounded focus-visible:outline-2 focus-visible:outline-[var(--vds-m3-color-primary)]">
                  {column.label}{active ? sort?.direction === "asc" ? <ChevronUp aria-hidden="true" size={14} /> : <ChevronDown aria-hidden="true" size={14} /> : <ChevronsUpDown aria-hidden="true" size={14} />}
                </button> : column.label}
              </th>;
            })}
          </tr>
        </thead>
        <tbody className="divide-y divide-[var(--vds-m3-color-outline-variant)]">
          {sortedRows.length ? sortedRows.map((row, index) => {
            const key = rowSelection?.getKey(row, index) ?? getRowKey?.(row, index) ?? index;
            const selected = !!rowSelection?.selectedKeys.includes(key);
            return <tr key={key} onClick={onRowClick ? (event) => { if (!(event.target as HTMLElement).closest("button, a, input, select, textarea, [role=button]")) onRowClick(row); } : undefined}
              onKeyDown={onRowClick ? (event) => { if (event.target === event.currentTarget && (event.key === "Enter" || event.key === " ")) { event.preventDefault(); onRowClick(row); } } : undefined}
              tabIndex={onRowClick ? 0 : undefined}
              className={cn("hover:bg-[var(--vds-m3-color-surface-container)]/60", selected && "bg-[var(--vds-m3-color-secondary-container)]/40", onRowClick && "cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-[var(--vds-m3-color-primary)]")}>
              {rowSelection && <td className="px-3 py-3"><input type="checkbox" aria-label={`Select row ${index + 1}`} checked={selected} onClick={(event) => event.stopPropagation()} onChange={(event) => rowSelection.onChange(event.target.checked ? [...rowSelection.selectedKeys, key] : rowSelection.selectedKeys.filter((item) => item !== key))} className="size-4 accent-[var(--vds-m3-color-primary)]" /></td>}
              {columns.map((column) => <td key={String(column.key)} className={cn("whitespace-nowrap px-4 py-3 text-[var(--vds-m3-color-on-surface)]", column.align === "right" && "text-right", column.align === "center" && "text-center")}>{column.render ? column.render(row, index) : row[column.key] as ReactNode}</td>)}
            </tr>;
          }) : <tr><td colSpan={columns.length + (rowSelection ? 1 : 0)} className="px-4 py-10 text-center text-[var(--vds-m3-color-on-surface-variant)]">{emptyMessage}</td></tr>}
        </tbody>
      </table>
    </div>
  );
}
