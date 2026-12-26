import { useEffect, useId, useRef, useState } from "react";
import { cn } from "../../../lib/cn";
import { DatePicker } from "./AdvancedControls";
import { TimePicker } from "./TimePicker";

export type DateTimeValue = { date: string; time: string };
export type DateTimePickerProps = {
  label: string;
  value?: DateTimeValue;
  defaultValue?: DateTimeValue;
  onChange?: (value: DateTimeValue) => void;
  minDate?: string;
  maxDate?: string;
  minTime?: string;
  maxTime?: string;
  helperText?: string;
  error?: string;
  required?: boolean;
  disabled?: boolean;
  name?: string;
  className?: string;
};

export function DateTimePicker({
  label, value, defaultValue = { date: "", time: "" }, onChange, minDate, maxDate,
  minTime, maxTime, helperText, error, required, disabled, name, className,
}: DateTimePickerProps) {
  const id = useId();
  const fieldsetRef = useRef<HTMLFieldSetElement>(null);
  const [internalValue, setInternalValue] = useState(defaultValue);
  const selected = value ?? internalValue;
  useEffect(() => {
    const form = fieldsetRef.current?.closest("form");
    if (!form) return;
    const reset = (event: Event) => queueMicrotask(() => {
      if (!event.defaultPrevented && value === undefined) setInternalValue(defaultValue);
    });
    form.addEventListener("reset", reset);
    return () => form.removeEventListener("reset", reset);
  }, [defaultValue, value]);
  const update = (next: Partial<DateTimeValue>) => {
    const updated = { ...selected, ...next };
    if (value === undefined) setInternalValue(updated);
    onChange?.(updated);
  };

  return (
    <fieldset ref={fieldsetRef} disabled={disabled} aria-describedby={helperText || error ? `${id}-hint` : undefined}
      aria-invalid={!!error || undefined} aria-required={required || undefined} className={cn("min-w-0 space-y-2", className)}>
      <legend className="text-sm font-medium text-[var(--vds-m3-color-on-surface)]">{label}{required && <span aria-hidden="true" className="ml-1 text-[var(--vds-m3-color-error)]">*</span>}</legend>
      <div className="grid min-w-0 grid-cols-1 gap-4 sm:grid-cols-2">
        <DatePicker label="Date" value={selected.date} min={minDate} max={maxDate} required={required} disabled={disabled} onChange={(date) => update({ date })} />
        <TimePicker label="Time" value={selected.time} min={minTime} max={maxTime} required={required} disabled={disabled} onChange={(time) => update({ time })} />
      </div>
      {name && <><input type="hidden" name={`${name}[date]`} value={selected.date} disabled={disabled} /><input type="hidden" name={`${name}[time]`} value={selected.time} disabled={disabled} /></>}
      {(helperText || error) && <p id={`${id}-hint`} className={cn("text-xs", error ? "text-[var(--vds-m3-color-error)]" : "text-[var(--vds-m3-color-on-surface-variant)]")}>{error ?? helperText}</p>}
    </fieldset>
  );
}
