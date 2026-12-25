import type { ReactNode, Key } from "react";

export type TableColumn<T> = { key: keyof T; label: string; render?: (row: T, index: number) => ReactNode };
export type TableProps<T extends object> = {
  columns: Array<TableColumn<T>>;
  rows: T[];
  caption?: string;
  ariaLabel?: string;
  emptyMessage?: ReactNode;
  getRowKey?: (row: T, index: number) => Key;
};

export function Table<T extends object>({
  columns,
  rows,
  caption,
  ariaLabel,
  emptyMessage = "No results found.",
  getRowKey,
}: TableProps<T>) {
  return (
    <div className="overflow-x-auto rounded-lg border border-[var(--vds-m3-color-outline-variant)]">
      <table
        aria-label={caption ? undefined : ariaLabel ?? "Data table"}
        className="w-full border-collapse text-left text-sm"
      >
        {caption && <caption className="sr-only">{caption}</caption>}
        <thead className="bg-[var(--vds-m3-color-surface-container)]">
          <tr>
            {columns.map((column, index) => (
              <th
                key={`${String(column.key)}-${index}`}
                scope="col"
                className="whitespace-nowrap px-4 py-3 font-semibold text-[var(--vds-m3-color-on-surface-variant)]"
              >
                {column.label}
              </th>
            ))}
          </tr>
        </thead>
        <tbody className="divide-y divide-[var(--vds-m3-color-outline-variant)]">
          {rows.length > 0 ? (
            rows.map((row, rowIndex) => (
              <tr
                key={getRowKey?.(row, rowIndex) ?? rowIndex}
                className="hover:bg-[var(--vds-m3-color-surface-container)]/60"
              >
                {columns.map((column, columnIndex) => (
                  <td
                    key={`${String(column.key)}-${columnIndex}`}
                    className="whitespace-nowrap px-4 py-3 text-[var(--vds-m3-color-on-surface)]"
                  >
                    {column.render ? column.render(row, rowIndex) : row[column.key] as ReactNode}
                  </td>
                ))}
              </tr>
            ))
          ) : (
            <tr>
              <td
                colSpan={Math.max(columns.length, 1)}
                className="px-4 py-10 text-center text-[var(--vds-m3-color-on-surface-variant)]"
              >
                {emptyMessage}
              </td>
            </tr>
          )}
        </tbody>
      </table>
    </div>
  );
}
