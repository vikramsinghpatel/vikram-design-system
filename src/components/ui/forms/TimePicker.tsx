import { useId, useState } from "react";
import { cn } from "../../../lib/cn";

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
}: {
  label: string;
  value?: string;
  defaultValue?: string;
  onChange?: (value: string) => void;
  min?: string;
  max?: string;
  step?: number;
  helperText?: string;
  error?: string;
  name?: string;
  required?: boolean;
  disabled?: boolean;
  className?: string;
}) {
  const id = useId();
  const hintId = `${id}-hint`;
  const [internalValue, setInternalValue] = useState(defaultValue);
  const selectedValue = value ?? internalValue;

  return (
    <div className="min-w-0 space-y-1.5">
      <label htmlFor={id} className="block text-xs font-medium text-foreground">
        {label}
      </label>
      <input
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
          "h-10 w-full rounded-[var(--radius-control)] border border-border bg-surface px-3 text-sm text-foreground outline-none transition-colors focus-visible:border-focus focus-visible:ring-2 focus-visible:ring-focus/20 disabled:cursor-not-allowed disabled:bg-surface-muted disabled:opacity-60 aria-[invalid=true]:border-danger",
          className,
        )}
      />
      {(helperText || error) && (
        <p id={hintId} className={cn("text-xs", error ? "text-danger" : "text-foreground-secondary")}>
          {error ?? helperText}
        </p>
      )}
    </div>
  );
}
