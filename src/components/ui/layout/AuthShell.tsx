import { useId, type ReactNode } from "react";
import { cn } from "../../../lib/cn";

export type AuthShellProps = {
  children: ReactNode;
  brand?: ReactNode;
  title?: ReactNode;
  description?: ReactNode;
  footer?: ReactNode;
  className?: string;
  contentClassName?: string;
};

export function AuthShell({ children, brand, title, description, footer, className, contentClassName }: AuthShellProps) {\n  const titleId = useId();
  return (
    <main className={cn("flex min-h-screen flex-col items-center justify-center bg-[var(--vds-m3-color-surface)] px-4 py-10 sm:px-6", className)}>
      {brand && <div className="mb-8">{brand}</div>}
      <section aria-labelledby={title ? titleId : undefined} className={cn("w-full max-w-md rounded-2xl border border-[var(--vds-m3-color-outline-variant)] bg-[var(--vds-m3-color-surface-container-low)] p-6 shadow-sm sm:p-8", contentClassName)}>
        {(title || description) && <header className="mb-6 space-y-2">
          {title && <h1 id={titleId} className="text-2xl font-semibold tracking-tight text-[var(--vds-m3-color-on-surface)]">{title}</h1>}
          {description && <p className="text-sm leading-6 text-[var(--vds-m3-color-on-surface-variant)]">{description}</p>}
        </header>}
        {children}
      </section>
      {footer && <footer className="mt-6 text-center text-sm text-[var(--vds-m3-color-on-surface-variant)]">{footer}</footer>}
    </main>
  );
}
