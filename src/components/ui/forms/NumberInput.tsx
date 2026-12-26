import { useId, type InputHTMLAttributes } from "react";
import { cn } from "../../../lib/cn";
export type NumberInputProps = Omit<InputHTMLAttributes<HTMLInputElement>, "type"> & { label: string; helperText?: string; error?: string; hideLabel?: boolean };
export function NumberInput({ label, helperText, error, hideLabel = false, id, className, ...props }: NumberInputProps) {
  const generatedId = useId(); const fieldId = id ?? generatedId; const hintId = fieldId + "-hint";
  return <div className="min-w-0 space-y-1.5">
    <label htmlFor={fieldId} className={cn("block text-sm font-medium text-[var(--vds-m3-color-on-surface)]", hideLabel && "sr-only")}>{label}</label>
    <input id={fieldId} type="number" inputMode="decimal" aria-invalid={error ? true : undefined} aria-describedby={helperText || error ? hintId : undefined} className={cn("h-10 w-full rounded-[var(--vds-m3-shape-medium)] border border-[var(--vds-m3-color-outline-variant)] bg-[var(--vds-m3-color-surface)] px-3 text-sm text-[var(--vds-m3-color-on-surface)] outline-none transition-colors focus-visible:border-[var(--vds-m3-color-primary)] focus-visible:ring-2 focus-visible:ring-[color-mix(in_srgb,var(--vds-m3-color-primary)_20%,transparent)] disabled:cursor-not-allowed disabled:opacity-50 aria-[invalid=true]:border-[var(--vds-m3-color-error)]", className)} {...props} />
    {(helperText || error) && <p id={hintId} className={cn("text-xs", error ? "text-[var(--vds-m3-color-error)]" : "text-[var(--vds-m3-color-on-surface-variant)]")}>{error ?? helperText}</p>}
  </div>;
}
