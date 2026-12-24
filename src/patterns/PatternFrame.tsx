import type { ReactNode } from "react";

export function PatternFrame({ id, title, description, children }: { id: string; title: string; description: string; children: ReactNode }) {
  return <article id={id} className="rounded-xl border border-border bg-surface p-5">
    <header className="mb-5">
      <h2 className="text-sm font-semibold">{title}</h2>
      <p className="mt-1 text-xs leading-5 text-foreground-secondary">{description}</p>
    </header>
    {children}
  </article>;
}
