import type { ReactNode, Key } from "react";

export type TableColumn<T> = { key: keyof T; label: string };
export type TableProps<T extends Record<string, ReactNode>> = { columns: Array<TableColumn<T>>; rows: T[]; caption?: string; getRowKey?: (row: T, index: number) => Key };

export function Table<T extends Record<string, ReactNode>>({ columns, rows, caption, getRowKey }: TableProps<T>) {
  return <div className="overflow-x-auto rounded-lg border border-border"><table className="w-full border-collapse text-left text-xs">{caption && <caption className="sr-only">{caption}</caption>}<thead className="bg-surface-muted"><tr>{columns.map((column) => <th key={String(column.key)} scope="col" className="whitespace-nowrap px-4 py-3 font-semibold text-foreground-secondary">{column.label}</th>)}</tr></thead><tbody className="divide-y divide-border">{rows.map((row, index) => <tr key={getRowKey?.(row, index) ?? index} className="hover:bg-surface-muted/60">{columns.map((column) => <td key={String(column.key)} className="whitespace-nowrap px-4 py-3 text-foreground">{row[column.key]}</td>)}</tr>)}</tbody></table></div>;
}
