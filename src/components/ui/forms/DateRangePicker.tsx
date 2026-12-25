import { useEffect, useId, useRef, useState } from "react";
import { cn } from "../../../lib/cn";
import { DatePicker } from "./AdvancedControls";

export type DateRangeValue = {
  start: string;
  end: string;
};

export type DateRangePickerProps = {
  label?: string;
  value?: DateRangeValue;
  defaultValue?: DateRangeValue;
  onChange?: (value: DateRangeValue) => void;
  min?: string;
  max?: string;
  helperText?: string;
  error?: string;
  required?: boolean;
  disabled?: boolean;
  name?: string;
};

export function DateRangePicker({
  label = "Date range",
  value,
  defaultValue = { start: "", end: "" },
  onChange,
  min,
  max,
  helperText,
  error,
  required,
  disabled,
  name,
}: DateRangePickerProps) {
  const id = useId();
  const hintId = `${id}-hint`;
  const fieldsetRef = useRef<HTMLFieldSetElement>(null);
  const [internalValue, setInternalValue] = useState<DateRangeValue>(defaultValue);
  const selected = value ?? internalValue;

  useEffect(() => {
    const form = fieldsetRef.current?.closest("form");
    if (!form) return;

    const onReset = (event: Event) => {
      queueMicrotask(() => {
        if (event.defaultPrevented || value !== undefined) return;
        setInternalValue({ ...defaultValue });
      });
    };

    form.addEventListener("reset", onReset);
    return () => form.removeEventListener("reset", onReset);
  }, [defaultValue, value]);

  const update = (next: DateRangeValue) => {
    if (value === undefined) setInternalValue(next);
    onChange?.(next);
  };

  return (
    <fieldset
      ref={fieldsetRef}
      disabled={disabled}
      aria-describedby={helperText || error ? hintId : undefined}
      aria-invalid={!!error || undefined}
      className="min-w-0 space-y-3"
    >
      <legend className="mb-2 text-sm font-medium text-[var(--vds-m3-color-on-surface)]">{label}</legend>
      <div className="grid min-w-0 grid-cols-1 gap-3 sm:grid-cols-2">
        <DatePicker
          label="Start date"
          value={selected.start}
          min={min}
          max={selected.end || max}
          required={required}
          disabled={disabled}
          onChange={(start) => update({
            start,
            end: selected.end && selected.end < start ? "" : selected.end,
          })}
        />
        <DatePicker
          label="End date"
          value={selected.end}
          min={selected.start || min}
          max={max}
          required={required}
          disabled={disabled}
          onChange={(end) => update({ ...selected, end })}
        />
      </div>
      {(helperText || error) && (
        <p id={hintId} className={cn("text-xs", error ? "text-[var(--vds-m3-color-error)]" : "text-[var(--vds-m3-color-on-surface-variant)]")}>
          {error ?? helperText}
        </p>
      )}
      {name && (
        <>
          <input type="hidden" name={`${name}[start]`} value={selected.start} disabled={disabled} />
          <input type="hidden" name={`${name}[end]`} value={selected.end} disabled={disabled} />
        </>
      )}
    </fieldset>
  );
}
