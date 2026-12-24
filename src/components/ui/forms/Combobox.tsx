import { useEffect, useId, useMemo, useRef, useState, type ChangeEvent, type KeyboardEvent } from "react";
import { cn } from "../../../lib/cn";

export type ComboboxOption = {
  label: string;
  value: string;
  disabled?: boolean;
};

type ComboboxProps = {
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
}: ComboboxProps) {
  const id = useId();
  const inputId = `${id}-input`;
  const listboxId = `${id}-listbox`;
  const hintId = `${id}-hint`;
  const rootRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const pendingValueRef = useRef<string | null>(null);
  const [internalValue, setInternalValue] = useState(defaultValue);
  const selectedValue = value ?? internalValue;
  const selectedOption = options.find((option) => option.value === selectedValue);
  const [query, setQuery] = useState(selectedOption?.label ?? "");
  const [open, setOpen] = useState(false);
  const [activeIndex, setActiveIndex] = useState(-1);
  const filteredOptions = useMemo(
    () => options.filter((option) => option.label.toLowerCase().includes(query.trim().toLowerCase())),
    [options, query],
  );
  const enabledOptions = filteredOptions.filter((option) => !option.disabled);
  const hasError = !!error || (required && !selectedValue);

  useEffect(() => {
    if (pendingValueRef.current !== null && selectedValue === pendingValueRef.current) {
      pendingValueRef.current = null;
      return;
    }
    pendingValueRef.current = null;
    setQuery(selectedOption?.label ?? "");
  }, [selectedValue, selectedOption?.label]);

  useEffect(() => {
    if (!open) return;
    const handlePointerDown = (event: PointerEvent) => {
      if (!rootRef.current?.contains(event.target as Node)) setOpen(false);
    };
    document.addEventListener("pointerdown", handlePointerDown);
    return () => document.removeEventListener("pointerdown", handlePointerDown);
  }, [open]);

  const updateValue = (nextValue: string) => {
    if (value === undefined) setInternalValue(nextValue);
    onChange?.(nextValue);
  };

  const chooseOption = (option: ComboboxOption) => {
    if (option.disabled) return;
    updateValue(option.value);
    setQuery(option.label);
    setOpen(false);
    setActiveIndex(-1);
  };

  const handleInputChange = (event: ChangeEvent<HTMLInputElement>) => {
    const nextQuery = event.currentTarget.value;
    pendingValueRef.current = "";
    setQuery(nextQuery);
    setOpen(true);
    setActiveIndex(-1);
    if (selectedValue) updateValue("");
  };

  const moveActive = (direction: 1 | -1) => {
    if (enabledOptions.length === 0) {
      setActiveIndex(-1);
      return;
    }
    setActiveIndex((current) => {
      const currentEnabledIndex = enabledOptions.findIndex((option) => option.value === filteredOptions[current]?.value);
      const next = currentEnabledIndex + direction;
      return (next + enabledOptions.length) % enabledOptions.length;
    });
  };

  const activeOption = enabledOptions[activeIndex];
  const activeOptionId = activeOption
    ? `${listboxId}-option-${filteredOptions.findIndex((option) => option.value === activeOption.value)}`
    : undefined;

  const handleKeyDown = (event: KeyboardEvent<HTMLInputElement>) => {
    if (event.key === "ArrowDown") {
      event.preventDefault();
      if (!open) setOpen(true);
      setActiveIndex((current) => Math.min(current + 1, enabledOptions.length - 1));
    } else if (event.key === "ArrowUp") {
      event.preventDefault();
      if (!open) setOpen(true);
      setActiveIndex((current) => Math.max(current <= 0 ? enabledOptions.length - 1 : current - 1, -1));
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
      setQuery(selectedOption?.label ?? "");
      inputRef.current?.blur();
    } else if (event.key === "Tab") {
      setOpen(false);
    }
  };

  return (
    <div ref={rootRef} className={cn("relative min-w-0 space-y-1.5", className)}>
      <label htmlFor={inputId} className="block text-xs font-medium text-foreground">{label}</label>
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
          onFocus={() => setOpen(true)}
          onChange={handleInputChange}
          onKeyDown={handleKeyDown}
          className="h-10 w-full rounded-[var(--radius-control)] border border-border bg-surface px-3 pr-9 text-sm text-foreground outline-none transition-colors placeholder:text-foreground-tertiary focus-visible:border-focus focus-visible:ring-2 focus-visible:ring-focus/20 disabled:cursor-not-allowed disabled:bg-surface-muted disabled:opacity-60 aria-[invalid=true]:border-danger"
        />
        {clearable && query && !disabled ? (
          <button
            type="button"
            aria-label={`Clear ${label}`}
            onClick={() => {
              pendingValueRef.current = "";
              setQuery("");
              updateValue("");
              setOpen(true);
              inputRef.current?.focus();
            }}
            className="absolute inset-y-0 right-2 flex items-center text-foreground-tertiary hover:text-foreground focus-visible:outline-2 focus-visible:outline-focus"
          >
            <span aria-hidden="true" className="material-symbols-rounded text-base">close</span>
          </button>
        ) : (
          <span aria-hidden="true" className="material-symbols-rounded pointer-events-none absolute inset-y-0 right-3 flex items-center text-base text-foreground-tertiary">search</span>
        )}
      </div>
      {name && <input type="hidden" name={name} value={selectedValue} />}
      {required && (
        <input
          type="text"
          tabIndex={-1}
          aria-hidden="true"
          required
          value={selectedValue}
          onChange={() => undefined}
          onInvalid={() => inputRef.current?.focus()}
          className="pointer-events-none absolute h-px w-px opacity-0"
        />
      )}
      {open && (
        <div className="absolute z-30 mt-1 max-h-56 w-full overflow-y-auto rounded-lg border border-border bg-surface p-1 shadow-[var(--elevation-overlay)]">
          <div id={listboxId} role="listbox" aria-label={label}>
            {filteredOptions.length === 0 ? (
              <p className="px-2.5 py-3 text-xs text-foreground-secondary">{emptyMessage}</p>
            ) : filteredOptions.map((option, index) => (
              <button
                key={option.value}
                id={`${listboxId}-option-${index}`}
                type="button"
                role="option"
                tabIndex={-1}
                aria-selected={option.value === selectedValue}
                aria-disabled={option.disabled || undefined}
                disabled={option.disabled}
                onMouseDown={(event) => event.preventDefault()}
                onMouseEnter={() => {
                  if (!option.disabled) setActiveIndex(enabledOptions.findIndex((item) => item.value === option.value));
                }}
                onClick={() => chooseOption(option)}
                className={cn(
                  "flex min-h-9 w-full items-center justify-between gap-3 rounded-md px-2.5 py-2 text-left text-xs transition-colors hover:bg-surface-muted focus-visible:outline-2 focus-visible:outline-focus disabled:cursor-not-allowed disabled:opacity-40",
                  activeOption?.value === option.value && "bg-surface-muted",
                  option.value === selectedValue ? "font-semibold text-foreground" : "text-foreground-secondary",
                )}
              >
                {option.label}
                {option.value === selectedValue && <span aria-hidden="true" className="material-symbols-rounded text-base text-primary">check</span>}
              </button>
            ))}
          </div>
        </div>
      )}
      {(helperText || error) && <p id={hintId} className={cn("text-xs", error ? "text-danger" : "text-foreground-secondary")}>{error ?? helperText}</p>}
    </div>
  );
}
