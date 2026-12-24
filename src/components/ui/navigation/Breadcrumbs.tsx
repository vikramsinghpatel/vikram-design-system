export type BreadcrumbItem = { label: string; href?: string };
export type BreadcrumbsProps = { items: BreadcrumbItem[] };

export function Breadcrumbs({ items }: BreadcrumbsProps) {
  if (items.length === 0) return null;

  const currentIndex = items.length - 1;

  return (
    <nav aria-label="Breadcrumb">
      <ol className="flex flex-wrap items-center gap-2 text-xs">
        {items.map((item, index) => {
          const isCurrent = index === currentIndex;

          return (
            <li key={`${item.label}-${index}`} className="flex items-center gap-2">
              <span aria-hidden="true" className="text-foreground-tertiary">
                {index > 0 ? "/" : ""}
              </span>
              {item.href && !isCurrent ? (
                <a
                  href={item.href}
                  className="text-foreground-secondary underline-offset-4 hover:text-foreground hover:underline"
                >
                  {item.label}
                </a>
              ) : (
                <span
                  aria-current={isCurrent ? "page" : undefined}
                  className={isCurrent ? "font-medium text-foreground" : "text-foreground-secondary"}
                >
                  {item.label}
                </span>
              )}
            </li>
          );
        })}
      </ol>
    </nav>
  );
}
