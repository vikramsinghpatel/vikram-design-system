import { useCallback, useEffect, useId, useMemo, useRef, useState, type ChangeEvent, type KeyboardEvent } from "react";
import { cn } from "../../../lib/cn";
import { scrollWithinContainer } from "../../../lib/scrollWithinContainer";
import { Check, Search, X } from "lucide-react";

export type ComboboxOption = {
  label: string;
  value: string;
  disabled?: boolean;
};

export type ComboboxProps = {
  label: string;
  options: ComboboxOption[];
  value?: string;
  defaultValue?: string;
  onChange?: (value: string) => void;
  name?: string;
  placeholder?: string;
  emptyMessage?: string;
  helperText?: string;
  error?: string;
  disabled?: boolean;
  required?: boolean;
  clearable?: boolean;
  className?: string;
  onSearch?: (query: string) => void;
};

export function Combobox({
  label,
  options,
  value,
  defaultValue = "",
  onChange,
  name,
  placeholder = "Search or select an option…",
  emptyMessage = "No matching options",
  helperText,
  error,
  disabled = false,
  required = false,
  clearable = false,
  className,
  onSearch,
}: ComboboxProps) {
  const id = useId();
  const inputId = id + "-input";
  const listboxId = id + "-listbox";
  const hintId = id + "-hint";
  const rootRef = useRef<HTMLDivElement>(null);
  const listboxRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const pendingValueRef = useRef<string | null>(null);
  const committedValueRef = useRef(value !== undefined ? value : defaultValue);
  const [internalValue, setInternalValue] = useState(defaultValue);
  const selectedValue = value !== undefined ? value : internalValue;
  const selectedOption = options.find((option) => option.value === selectedValue);
  const [query, setQuery] = useState(selectedOption?.label ?? "");
  const [open, setOpen] = useState(false);
  const [activeIndex, setActiveIndex] = useState(-1);
  const filteredOptions = useMemo(
    () => options.filter((option) => option.label.toLowerCase().includes(query.trim().toLowerCase())),
    [options, query],
  );
  const enabledOptions = filteredOptions.filter((option) => !option.disabled);
  const activeOption = enabledOptions[activeIndex];
  const activeOptionId = activeOption
    ? listboxId + "-option-" + filteredOptions.findIndex((option) => option.value === activeOption.value)
    : undefined;
  const hasError = !!error;
  const updateValue = useCallback((nextValue: string) => {
    if (value === undefined) setInternalValue(nextValue);
    onChange?.(nextValue);
  }, [onChange, value]);

  useEffect(() => {
    if (open && activeOptionId) scrollWithinContainer(listboxRef.current, document.getElementById(activeOptionId));
  }, [open, activeOptionId]);

  useEffect(() => {
    if (pendingValueRef.current !== null && selectedValue === pendingValueRef.current) {
      const pendingValue = pendingValueRef.current;
      pendingValueRef.current = null;
      if (pendingValue !== "") committedValueRef.current = selectedValue;
      return;
    }
    pendingValueRef.current = null;
    committedValueRef.current = selectedValue;
    setQuery(selectedOption?.label ?? "");
  }, [selectedValue, selectedOption?.label]);

  useEffect(() => {
    if (!open) return;
    const handlePointerDown = (event: PointerEvent) => {
      if (!rootRef.current?.contains(event.target as Node)) {
        setOpen(false);
        setActiveIndex(-1);
        const restoredValue = options.some((option) => option.value === committedValueRef.current) ? committedValueRef.current : "";
        updateValue(restoredValue);
        setQuery(options.find((option) => option.value === restoredValue)?.label ?? "");
      }
    };
    const handleFocusIn = (event: FocusEvent) => {
      if (!rootRef.current?.contains(event.target as Node)) {
        setOpen(false);
        setActiveIndex(-1);
        const restoredValue = options.some((option) => option.value === committedValueRef.current) ? committedValueRef.current : "";
        updateValue(restoredValue);
        setQuery(options.find((option) => option.value === restoredValue)?.label ?? "");
      }
    };
    document.addEventListener("pointerdown", handlePointerDown);
    document.addEventListener("focusin", handleFocusIn);
    return () => {
      document.removeEventListener("pointerdown", handlePointerDown);
      document.removeEventListener("focusin", handleFocusIn);
    };
  }, [open, options, updateValue]);

  useEffect(() => {
    const form = rootRef.current?.closest("form");
    if (!form) return;
    const handleReset = (event: Event) => {
      queueMicrotask(() => {
        if (event.defaultPrevented) return;
        const nextValue = value !== undefined ? value : defaultValue;
        const nextOption = options.find((option) => option.value === nextValue);
        if (value === undefined) setInternalValue(defaultValue);
        committedValueRef.current = nextValue;
        pendingValueRef.current = null;
        setQuery(nextOption?.label ?? "");
        setOpen(false);
        setActiveIndex(-1);
      });
    };
    form.addEventListener("reset", handleReset);
    return () => form.removeEventListener("reset", handleReset);
  }, [defaultValue, options, value]);


  const chooseOption = (option: ComboboxOption) => {
    if (option.disabled) return;
    pendingValueRef.current = option.value;
    committedValueRef.current = option.value;
    updateValue(option.value);
    setQuery(option.label);
    setOpen(false);
    setActiveIndex(-1);
  };

  const handleInputChange = (event: ChangeEvent<HTMLInputElement>) => {
    const nextQuery = event.currentTarget.value;
    pendingValueRef.current = "";
    setQuery(nextQuery);
    onSearch?.(nextQuery);
    setOpen(true);
    setActiveIndex(-1);
    if (selectedValue) updateValue("");
  };

  const handleKeyDown = (event: KeyboardEvent<HTMLInputElement>) => {
    if (event.key === "ArrowDown" && enabledOptions.length > 0) {
      event.preventDefault();
      setOpen(true);
      setActiveIndex((current) => current < 0 ? 0 : (current + 1) % enabledOptions.length);
    } else if (event.key === "ArrowUp" && enabledOptions.length > 0) {
      event.preventDefault();
      setOpen(true);
      setActiveIndex((current) => current <= 0 ? enabledOptions.length - 1 : current - 1);
    } else if (event.key === "Home" && open && enabledOptions.length > 0) {
      event.preventDefault();
      setActiveIndex(0);
    } else if (event.key === "End" && open && enabledOptions.length > 0) {
      event.preventDefault();
      setActiveIndex(enabledOptions.length - 1);
    } else if (event.key === "Enter" && open && activeOption) {
      event.preventDefault();
      chooseOption(activeOption);
    } else if (event.key === "Escape" && open) {
      event.preventDefault();
      setOpen(false);
      setActiveIndex(-1);
      const restoredValue = options.some((option) => option.value === committedValueRef.current) ? committedValueRef.current : "";
      updateValue(restoredValue);
      setQuery(options.find((option) => option.value === restoredValue)?.label ?? "");
    } else if (event.key === "Tab" && open) {
      setOpen(false);
      setActiveIndex(-1);
      const restoredValue = options.some((option) => option.value === committedValueRef.current) ? committedValueRef.current : "";
      updateValue(restoredValue);
      setQuery(options.find((option) => option.value === restoredValue)?.label ?? "");
    }
  };

  return (
    <div ref={rootRef} className={cn("relative min-w-0 space-y-1.5", className)}>
      <label htmlFor={inputId} className="block text-sm font-medium text-[var(--vds-m3-color-on-surface)]">{label}</label>
      <div className="relative">
        <input
          ref={inputRef}
          id={inputId}
          type="text"
          role="combobox"
          value={query}
          placeholder={placeholder}
          disabled={disabled}
          autoComplete="off"
          aria-autocomplete="list"
          aria-haspopup="listbox"
          aria-expanded={open}
          aria-controls={listboxId}
          aria-activedescendant={open ? activeOptionId : undefined}
          aria-describedby={helperText || error ? hintId : undefined}
          aria-invalid={hasError || undefined}
          aria-required={required || undefined}
          onFocus={() => { setQuery(""); setActiveIndex(-1); setOpen(true); }}
          onChange={handleInputChange}
          onKeyDown={handleKeyDown}
          className="h-10 w-full rounded-[var(--vds-m3-shape-medium)] border border-[var(--vds-m3-color-outline-variant)] bg-[var(--vds-m3-color-surface)] px-3 pr-9 text-sm text-[var(--vds-m3-color-on-surface)] outline-none transition-colors placeholder:text-[var(--vds-m3-color-on-surface-variant)] focus-visible:border-[var(--vds-m3-color-primary)] focus-visible:ring-2 focus-visible:ring-[color-mix(in_srgb,var(--vds-m3-color-primary)_20%,transparent)] disabled:cursor-not-allowed disabled:bg-[var(--vds-m3-color-surface-container)] disabled:opacity-60 aria-[invalid=true]:border-[var(--vds-m3-color-error)]"
        />
        {clearable && query && !disabled ? (
          <button
            type="button"
            aria-label={"Clear " + label}
            onClick={() => {
              pendingValueRef.current = "";
              committedValueRef.current = "";
              setQuery("");
              updateValue("");
              setOpen(true);
              setActiveIndex(-1);
              inputRef.current?.focus({ preventScroll: true });
            }}
            className="absolute inset-y-0 right-2 flex items-center text-[var(--vds-m3-color-on-surface-variant)] hover:text-[var(--vds-m3-color-on-surface)] focus-visible:outline-2 focus-visible:outline-[var(--vds-m3-color-primary)]"
          >
            <X aria-hidden="true" className="size-4" />
          </button>
        ) : (
          <Search aria-hidden="true" className="pointer-events-none absolute right-3 top-1/2 size-4 -translate-y-1/2 text-[var(--vds-m3-color-on-surface-variant)]" />
        )}
      </div>
      {name && <input type="hidden" name={name} value={selectedValue} disabled={disabled} />}
      {required && (
        <input
          type="text"
          tabIndex={-1}
          aria-label={label + " selection is required"}
          required
          disabled={disabled}
          value={selectedValue}
          onChange={() => undefined}
          onInvalid={() => inputRef.current?.focus({ preventScroll: true })}
          className="sr-only"
        />
      )}
      {open && (
        <div ref={listboxRef} className="absolute z-30 mt-1 max-h-56 w-full overflow-y-auto rounded-lg border border-[var(--vds-m3-color-outline-variant)] bg-[var(--vds-m3-color-surface)] p-1 shadow-[var(--vds-m3-elevation-shadow-level2)]">
          <div id={listboxId} role="listbox" aria-label={label}>
            {filteredOptions.map((option, index) => (
              <div
                key={option.value}
                id={listboxId + "-option-" + index}
                role="option"
                aria-selected={option.value === selectedValue}
                aria-disabled={option.disabled || undefined}
                onMouseDown={(event) => event.preventDefault()}
                onMouseEnter={() => {
                  if (!option.disabled) setActiveIndex(enabledOptions.findIndex((item) => item.value === option.value));
                }}
                onClick={() => chooseOption(option)}
                className={cn(
                  "flex min-h-9 w-full items-center justify-between gap-3 rounded-md px-2.5 py-2 text-left text-sm transition-colors hover:bg-[var(--vds-m3-color-surface-container)]",
                  activeOption?.value === option.value && "bg-[var(--vds-m3-color-surface-container)]",
                  option.disabled && "cursor-not-allowed opacity-40",
                  option.value === selectedValue ? "font-semibold text-[var(--vds-m3-color-on-surface)]" : "text-[var(--vds-m3-color-on-surface-variant)]",
                )}
              >
                {option.label}
                {option.value === selectedValue && <Check aria-hidden="true" className="size-4 text-[var(--vds-m3-color-primary)]" />}
              </div>
            ))}
          </div>
          {filteredOptions.length === 0 && <p role="status" className="px-2.5 py-3 text-sm text-[var(--vds-m3-color-on-surface-variant)]">{emptyMessage}</p>}
        </div>
      )}
      {(helperText || error) && <p id={hintId} className={cn("text-xs", error ? "text-[var(--vds-m3-color-error)]" : "text-[var(--vds-m3-color-on-surface-variant)]")}>{error ?? helperText}</p>}
    </div>
  );
}
