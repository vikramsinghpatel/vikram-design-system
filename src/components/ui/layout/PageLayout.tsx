import type { ReactNode } from "react";

export type PageLayoutProps = {
  title: string;
  description?: string;
  actions?: ReactNode;
  children: ReactNode;
  aside?: ReactNode;
  width?: "reading" | "standard" | "wide" | "full";
};

const widths = {
  reading: "max-w-3xl",
  standard: "max-w-5xl",
  wide: "max-w-7xl",
  full: "max-w-none",
};

/** Responsive page frame; content and business logic remain caller-owned. */
export function PageLayout({ title, description, actions, children, aside, width = "standard" }: PageLayoutProps) {
  return <div className={`mx-auto w-full space-y-6 px-4 py-6 sm:px-6 lg:px-8 ${widths[width]}`}>
    <header className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
      <div className="min-w-0">
        <h1 className="text-2xl font-semibold tracking-tight sm:text-3xl">{title}</h1>
        {description && <p className="mt-2 text-sm text-foreground-secondary">{description}</p>}
      </div>
      {actions && <div className="flex flex-wrap items-center gap-2">{actions}</div>}
    </header>
    <div className={aside ? "grid min-w-0 gap-6 lg:grid-cols-[minmax(0,1fr)_18rem]" : "min-w-0"}>
      <div className="min-w-0">{children}</div>
      {aside && <aside className="min-w-0">{aside}</aside>}
    </div>
  </div>;
}

export function ResponsiveGrid({ children }: { children: ReactNode }) {
  return <div className="grid min-w-0 grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-3">{children}</div>;
}
