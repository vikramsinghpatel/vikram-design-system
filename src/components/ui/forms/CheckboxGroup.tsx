import { useId, useState } from "react";
import { cn } from "../../../lib/cn";

export type CheckboxGroupOption = { label: string; value: string; description?: string; disabled?: boolean };
export type CheckboxGroupProps = {
  label: string;
  options: CheckboxGroupOption[];
  value?: string[];
  defaultValue?: string[];
  onChange?: (value: string[]) => void;
  name?: string;
  description?: string;
  error?: string;
  required?: boolean;
  disabled?: boolean;
  direction?: "vertical" | "horizontal";
  className?: string;
};

export function CheckboxGroup({
  label, options, value, defaultValue = [], onChange, name, description, error,
  required, disabled, direction = "vertical", className,
}: CheckboxGroupProps) {
  const id = useId();
  const [internalValue, setInternalValue] = useState(defaultValue);
  const selected = value ?? internalValue;
  const hintId = `${id}-hint`;
  const update = (optionValue: string, checked: boolean) => {
    const next = checked ? [...selected, optionValue] : selected.filter((item) => item !== optionValue);
    if (value === undefined) setInternalValue(next);
    onChange?.(next);
  };

  return (
    <fieldset disabled={disabled} aria-describedby={description || error ? hintId : undefined} aria-invalid={!!error || undefined} aria-required={required || undefined} className={cn("min-w-0 space-y-3", className)}>
      <legend className="text-sm font-medium text-[var(--vds-m3-color-on-surface)]">
        {label}{required && <span aria-hidden="true" className="ml-1 text-[var(--vds-m3-color-error)]">*</span>}
      </legend>
      <div className={cn("flex gap-3", direction === "horizontal" ? "flex-row flex-wrap" : "flex-col")}>
        {options.map((option, index) => {
          const inputId = `${id}-${index}`;
          const checked = selected.includes(option.value);
          return (
            <label key={option.value} htmlFor={inputId} className={cn("flex min-w-0 items-start gap-3 text-sm", option.disabled && "cursor-not-allowed opacity-50")}>
              <input id={inputId} type="checkbox" name={name} value={option.value} checked={checked} disabled={option.disabled}
                onChange={(event) => update(option.value, event.target.checked)}
                className="mt-0.5 size-4 shrink-0 accent-[var(--vds-m3-color-primary)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--vds-m3-color-primary)]" />
              <span className="min-w-0">
                <span className="block font-medium text-[var(--vds-m3-color-on-surface)]">{option.label}</span>
                {option.description && <span className="mt-0.5 block text-xs text-[var(--vds-m3-color-on-surface-variant)]">{option.description}</span>}
              </span>
            </label>
          );
        })}
      </div>
      {(description || error) && <p id={hintId} className={cn("text-xs", error ? "text-[var(--vds-m3-color-error)]" : "text-[var(--vds-m3-color-on-surface-variant)]")}>{error ?? description}</p>}
    </fieldset>
  );
}
