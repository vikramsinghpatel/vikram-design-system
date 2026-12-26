import { cloneElement, isValidElement, useId, type ReactElement, type ReactNode } from "react";
import { cn } from "../../../lib/cn";
export type FormFieldProps = { label: ReactNode; children: ReactNode; description?: ReactNode; error?: ReactNode; htmlFor?: string; required?: boolean; className?: string };
export function FormField({ label, children, description, error, htmlFor, required, className }: FormFieldProps) {
  const id = useId();
  const describedBy = [description ? id + "-description" : null, error ? id + "-error" : null].filter(Boolean).join(" ") || undefined;
  const native = isValidElement<Record<string, unknown>>(children) && typeof children.type === "string" && ["input", "textarea", "select"].includes(children.type);
  const element = native ? children as ReactElement<Record<string, unknown>> : null;
  const labelFor = htmlFor ?? (element ? String(element.props.id ?? id) : undefined);
  const control = element ? cloneElement(element, {
    id: labelFor,
    "aria-describedby": [element.props["aria-describedby"], describedBy].filter(Boolean).join(" ") || undefined,
    "aria-invalid": error ? true : element.props["aria-invalid"],
    required: required || element.props.required,
  }) : children;
  return <div className={cn("min-w-0 space-y-1.5", className)}>
    <label htmlFor={labelFor} className="block text-sm font-medium text-[var(--vds-m3-color-on-surface)]">{label}{required && <span aria-hidden="true" className="ml-1 text-[var(--vds-m3-color-error)]">*</span>}</label>
    {control}
    {description && <p id={id + "-description"} className="text-xs leading-5 text-[var(--vds-m3-color-on-surface-variant)]">{description}</p>}
    {error && <p id={id + "-error"} role="alert" className="text-xs leading-5 text-[var(--vds-m3-color-error)]">{error}</p>}
  </div>;
}
