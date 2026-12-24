import { useState } from "react";
import { DatePicker } from "./AdvancedControls";

export type DateRangeValue = {
  start: string;
  end: string;
};

export function DateRangePicker({
  label = "Date range",
  value,
  defaultValue = { start: "", end: "" },
  onChange,
  min,
  max,
  helperText,
  required,
  disabled,
}: {
  label?: string;
  value?: DateRangeValue;
  defaultValue?: DateRangeValue;
  onChange?: (value: DateRangeValue) => void;
  min?: string;
  max?: string;
  helperText?: string;
  required?: boolean;
  disabled?: boolean;
}) {
  const [internalValue, setInternalValue] = useState<DateRangeValue>(defaultValue);
  const selected = value ?? internalValue;

  const update = (next: DateRangeValue) => {
    if (value === undefined) setInternalValue(next);
    onChange?.(next);
  };

  return (
    <fieldset disabled={disabled} className="min-w-0 space-y-3">
      <legend className="mb-2 text-xs font-medium text-foreground">{label}</legend>
      <div className="grid min-w-0 grid-cols-1 gap-3 sm:grid-cols-2">
        <DatePicker
          label="Start date"
          value={selected.start}
          min={min}
          max={selected.end || max}
          required={required}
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
          onChange={(end) => update({ ...selected, end })}
        />
      </div>
      {helperText && <p className="text-xs text-foreground-secondary">{helperText}</p>}
    </fieldset>
  );
}
