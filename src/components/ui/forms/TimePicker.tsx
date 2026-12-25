import { useEffect, useId, useRef, useState } from "react";
import { cn } from "../../../lib/cn";

export type TimePickerProps = { label: string; value?: string; defaultValue?: string; onChange?: (value: string) => void; min?: string; max?: string; step?: number; helperText?: string; error?: string; name?: string; required?: boolean; disabled?: boolean; className?: string; };

export function TimePicker({
  label,
  value,
  defaultValue = "",
  onChange,
  min,
  max,
  step = 60,
  helperText,
  error,
  name,
  required,
  disabled,
  className,
}: TimePickerProps) {
  const id = useId();
  const inputRef = useRef<HTMLInputElement>(null);
  const hintId = `${id}-hint`;
  const [internalValue, setInternalValue] = useState(defaultValue);
  const selectedValue = value ?? internalValue;

  useEffect(() => {
    const form = inputRef.current?.closest("form");
    if (!form) return;
    const onReset = (event: Event) => {
      queueMicrotask(() => {
        if (event.defaultPrevented || value !== undefined) return;
        setInternalValue(defaultValue);
      });
    };
    form.addEventListener("reset", onReset);
    return () => form.removeEventListener("reset", onReset);
  }, [defaultValue, value]);

  return (
    <div className="min-w-0 space-y-1.5">
      <label htmlFor={id} className="block text-sm font-medium text-[var(--vds-m3-color-on-surface)]">
        {label}
      </label>
      <input
        ref={inputRef}
        id={id}
        type="time"
        name={name}
        value={selectedValue}
        min={min}
        max={max}
        step={step}
        required={required}
        disabled={disabled}
        aria-invalid={!!error || undefined}
        aria-describedby={helperText || error ? hintId : undefined}
        onChange={(event) => {
          const next = event.currentTarget.value;
          if (value === undefined) setInternalValue(next);
          onChange?.(next);
        }}
        className={cn(
          "h-10 w-full rounded-[var(--vds-m3-shape-medium)] border border-[var(--vds-m3-color-outline-variant)] bg-[var(--vds-m3-color-surface)] px-3 text-sm text-[var(--vds-m3-color-on-surface)] outline-none transition-colors focus-visible:border-[var(--vds-m3-color-primary)] focus-visible:ring-2 focus-visible:ring-[color-mix(in_srgb,var(--vds-m3-color-primary)_20%,transparent)] disabled:cursor-not-allowed disabled:bg-[var(--vds-m3-color-surface-container)] disabled:opacity-60 aria-[invalid=true]:border-[var(--vds-m3-color-error)]",
          className,
        )}
      />
      {(helperText || error) && (
        <p id={hintId} className={cn("text-xs", error ? "text-[var(--vds-m3-color-error)]" : "text-[var(--vds-m3-color-on-surface-variant)]")}>
          {error ?? helperText}
        </p>
      )}
    </div>
  );
}
