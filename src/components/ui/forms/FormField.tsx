import { useId, type ReactNode } from "react";
import { cn } from "../../../lib/cn";
export type FormFieldProps = { label: ReactNode; children: ReactNode; description?: ReactNode; error?: ReactNode; htmlFor?: string; required?: boolean; className?: string };
export function FormField({ label, children, description, error, htmlFor, required, className }: FormFieldProps) {
  const id = useId();
  const describedBy = [description ? id + "-description" : null, error ? id + "-error" : null].filter(Boolean).join(" ") || undefined;
  return <div className={cn("min-w-0 space-y-1.5", className)}>
    <label htmlFor={htmlFor} className="block text-sm font-medium text-[var(--vds-m3-color-on-surface)]">{label}{required && <span aria-hidden="true" className="ml-1 text-[var(--vds-m3-color-error)]">*</span>}</label>
    <div aria-describedby={describedBy} aria-invalid={error ? true : undefined}>{children}</div>
    {description && <p id={id + "-description"} className="text-xs leading-5 text-[var(--vds-m3-color-on-surface-variant)]">{description}</p>}
    {error && <p id={id + "-error"} role="alert" className="text-xs leading-5 text-[var(--vds-m3-color-error)]">{error}</p>}
  </div>;
}
