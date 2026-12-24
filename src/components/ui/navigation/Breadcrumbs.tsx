export type BreadcrumbItem = { label: string; href?: string };
export type BreadcrumbsProps = { items: BreadcrumbItem[] };

export function Breadcrumbs({ items }: BreadcrumbsProps) {
  return <nav aria-label="Breadcrumb"><ol className="flex flex-wrap items-center gap-2 text-xs">{items.map((item, index) => <li key={item.label} className="flex items-center gap-2"><span aria-hidden="true" className="text-foreground-tertiary">{index > 0 ? "/" : ""}</span>{item.href ? <a href={item.href} className="text-foreground-secondary underline-offset-4 hover:text-foreground hover:underline">{item.label}</a> : <span aria-current="page" className="font-medium text-foreground">{item.label}</span>}</li>)}</ol></nav>;
}
