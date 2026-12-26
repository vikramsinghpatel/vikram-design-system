import { useEffect, useId, useMemo, useRef, useState, type KeyboardEvent } from "react";
import { cn } from "../../../lib/cn";
import { scrollWithinContainer } from "../../../lib/scrollWithinContainer";
import { Check, ChevronDown, Square, X } from "lucide-react";

export type MultiSelectOption = {
  label: string;
  value: string;
  disabled?: boolean;
};

export type MultiSelectProps = {
  label: string;
  options: MultiSelectOption[];
  value?: string[];
  defaultValue?: string[];
  onChange?: (value: string[]) => void;
  name?: string;
  placeholder?: string;
  searchPlaceholder?: string;
  helperText?: string;
  error?: string;
  disabled?: boolean;
  required?: boolean;
  maxSelected?: number;
  selectAll?: boolean;
  className?: string;
};

export function MultiSelect({
  label,
  options,
  value,
  defaultValue = [],
  onChange,
  name,
  placeholder = "Select options",
  searchPlaceholder = "Search options…",
  helperText,
  error,
  disabled = false,
  required = false,
  maxSelected,
  selectAll = false,
  className,
}: MultiSelectProps) {
  const id = useId();
  const triggerId = id + "-trigger";
  const listboxId = id + "-listbox";
  const hintId = id + "-hint";
  const rootRef = useRef<HTMLDivElement>(null);
  const triggerRef = useRef<HTMLButtonElement>(null);
  const searchRef = useRef<HTMLInputElement>(null);
  const listboxRef = useRef<HTMLDivElement>(null);
  const [internalValue, setInternalValue] = useState(defaultValue);
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState("");
  const [activeIndex, setActiveIndex] = useState(0);
  const selected = value !== undefined ? value : internalValue;
  const selectedSet = new Set(selected);
  const filteredOptions = useMemo(
    () => options.filter((option) => option.label.toLowerCase().includes(query.trim().toLowerCase())),
    [options, query],
  );
  const canAdd = maxSelected === undefined || selected.length < maxSelected;
  const enabledOptions = filteredOptions.filter((option) => !option.disabled && (selectedSet.has(option.value) || canAdd));
  const activeOption = enabledOptions[activeIndex];
  const activeOptionId = activeOption
    ? listboxId + "-option-" + filteredOptions.findIndex((option) => option.value === activeOption.value)
    : undefined;
  const hasError = !!error;

  useEffect(() => {
    if (open && activeOptionId) scrollWithinContainer(listboxRef.current, document.getElementById(activeOptionId));
  }, [open, activeOptionId]);

  useEffect(() => {
    if (!open) return;
    const handlePointerDown = (event: PointerEvent) => {
      if (!rootRef.current?.contains(event.target as Node)) {
        setOpen(false);
        setQuery("");
        setActiveIndex(0);
      }
    };
    const handleFocusIn = (event: FocusEvent) => {
      if (!rootRef.current?.contains(event.target as Node)) {
        setOpen(false);
        setQuery("");
        setActiveIndex(0);
      }
    };
    document.addEventListener("pointerdown", handlePointerDown);
    document.addEventListener("focusin", handleFocusIn);
    return () => {
      document.removeEventListener("pointerdown", handlePointerDown);
      document.removeEventListener("focusin", handleFocusIn);
    };
  }, [open]);

  useEffect(() => {
    if (activeIndex >= enabledOptions.length) setActiveIndex(0);
  }, [activeIndex, enabledOptions.length]);

  useEffect(() => {
    const form = rootRef.current?.closest("form");
    if (!form) return;
    const handleReset = (event: Event) => {
      queueMicrotask(() => {
        if (event.defaultPrevented) return;
        if (value === undefined) setInternalValue(defaultValue);
        setOpen(false);
        setQuery("");
        setActiveIndex(0);
      });
    };
    form.addEventListener("reset", handleReset);
    return () => form.removeEventListener("reset", handleReset);
  }, [defaultValue, value]);

  const updateSelection = (next: string[]) => {
    const unique = Array.from(new Set(next));
    if (value === undefined) setInternalValue(unique);
    onChange?.(unique);
  };

  const toggleOption = (option: MultiSelectOption) => {
    if (option.disabled || disabled) return;
    if (selectedSet.has(option.value)) {
      updateSelection(selected.filter((item) => item !== option.value));
    } else if (canAdd) {
      updateSelection([...selected, option.value]);
    }
  };

  const close = (restoreFocus = false) => {
    setOpen(false);
    setQuery("");
    setActiveIndex(0);
    if (restoreFocus) requestAnimationFrame(() => triggerRef.current?.focus({ preventScroll: true }));
  };

  const openMenu = () => {
    setOpen(true);
    setActiveIndex(0);
    requestAnimationFrame(() => searchRef.current?.focus({ preventScroll: true }));
  };

  const onTriggerKeyDown = (event: KeyboardEvent<HTMLButtonElement>) => {
    if (event.key === "ArrowDown" || event.key === "Enter" || event.key === " ") {
      event.preventDefault();
      openMenu();
    } else if (event.key === "Escape" && open) {
      event.preventDefault();
      close(true);
    } else if (event.key === "Backspace" && selected.length > 0 && !open) {
      updateSelection(selected.slice(0, -1));
    }
  };

  const onSearchKeyDown = (event: KeyboardEvent<HTMLInputElement>) => {
    if (event.key === "Escape") {
      event.preventDefault();
      close(true);
    } else if (event.key === "ArrowDown" && enabledOptions.length > 0) {
      event.preventDefault();
      setActiveIndex((index) => (index + 1) % enabledOptions.length);
    } else if (event.key === "ArrowUp" && enabledOptions.length > 0) {
      event.preventDefault();
      setActiveIndex((index) => index <= 0 ? enabledOptions.length - 1 : index - 1);
    } else if (event.key === "Home" && enabledOptions.length > 0) {
      event.preventDefault();
      setActiveIndex(0);
    } else if (event.key === "End" && enabledOptions.length > 0) {
      event.preventDefault();
      setActiveIndex(enabledOptions.length - 1);
    } else if (event.key === "Enter" && activeOption) {
      event.preventDefault();
      toggleOption(activeOption);
    }
  };

  return (
    <div ref={rootRef} className={cn("relative min-w-0 space-y-1.5", className)}>
      <label htmlFor={triggerId} className="block text-sm font-medium text-[var(--vds-m3-color-on-surface)]">{label}</label>
      <button
        ref={triggerRef}
        id={triggerId}
        type="button"
        disabled={disabled}
        aria-haspopup="listbox"
        aria-expanded={open}
        aria-controls={listboxId}
        aria-describedby={helperText || error ? hintId : undefined}
        aria-invalid={hasError || undefined}
        aria-required={required || undefined}
        onClick={() => open ? close() : openMenu()}
        onKeyDown={onTriggerKeyDown}
        className="flex min-h-10 w-full items-center justify-between gap-3 rounded-[var(--vds-m3-shape-medium)] border border-[var(--vds-m3-color-outline-variant)] bg-[var(--vds-m3-color-surface)] px-3 py-2 text-left text-sm text-[var(--vds-m3-color-on-surface)] outline-none transition-colors hover:bg-[var(--vds-m3-color-surface-container)] focus-visible:border-[var(--vds-m3-color-primary)] focus-visible:ring-2 focus-visible:ring-[color-mix(in_srgb,var(--vds-m3-color-primary)_20%,transparent)] disabled:cursor-not-allowed disabled:opacity-50 aria-[invalid=true]:border-[var(--vds-m3-color-error)]"
      >
        <span className={cn("min-w-0 truncate", selected.length === 0 && "text-[var(--vds-m3-color-on-surface-variant)]")}>
          {selected.length === 0 ? placeholder : selected.length + " selected"}
        </span>
        <ChevronDown aria-hidden="true" className={cn("size-4 shrink-0 text-[var(--vds-m3-color-on-surface-variant)] transition-transform", open && "rotate-180")} />
      </button>

      <span className="sr-only" aria-live="polite" aria-atomic="true">{selected.length} selected</span>

      {selected.length > 0 && (
        <ul aria-label={"Selected " + label} className="flex flex-wrap gap-1.5">
          {selected.map((selectedValue) => {
            const option = options.find((item) => item.value === selectedValue);
            if (!option) return null;
            return (
              <li key={selectedValue}>
                <span className="inline-flex items-center gap-1 rounded-md bg-[var(--vds-m3-color-surface-container)] px-2 py-1 text-xs text-[var(--vds-m3-color-on-surface)]">
                  {option.label}
                  <button
                    type="button"
                    disabled={disabled}
                    aria-label={"Remove " + option.label}
                    onClick={() => updateSelection(selected.filter((item) => item !== selectedValue))}
                    className="rounded-sm text-[var(--vds-m3-color-on-surface-variant)] hover:text-[var(--vds-m3-color-on-surface)] focus-visible:outline-2 focus-visible:outline-[var(--vds-m3-color-primary)] disabled:opacity-40"
                  >
                    <X aria-hidden="true" className="size-4" />
                  </button>
                </span>
              </li>
            );
          })}
        </ul>
      )}

      {name && selected.map((item) => <input key={item} type="hidden" name={name} value={item} disabled={disabled} />)}
      {required && (
        <input
          className="sr-only"
          tabIndex={-1}
          aria-label={label + " is required"}
          required
          disabled={disabled}
          value={selected.length ? "selected" : ""}
          onChange={() => undefined}
          onInvalid={() => triggerRef.current?.focus({ preventScroll: true })}
        />
      )}

      {open && (
        <div ref={listboxRef} className="absolute z-30 mt-1 max-h-56 w-full overflow-y-auto rounded-lg border border-[var(--vds-m3-color-outline-variant)] bg-[var(--vds-m3-color-surface)] p-2 shadow-[var(--vds-m3-elevation-shadow-level2)]">
          <input
            ref={searchRef}
            type="search"
            role="combobox"
            value={query}
            onChange={(event) => { setQuery(event.currentTarget.value); setActiveIndex(0); }}
            onKeyDown={onSearchKeyDown}
            placeholder={searchPlaceholder}
            aria-label={"Search " + label}
            aria-autocomplete="list"
            aria-haspopup="listbox"
            aria-expanded={open}
            aria-controls={listboxId}
            aria-activedescendant={activeOptionId}
            className="mb-2 h-9 w-full rounded-md border border-[var(--vds-m3-color-outline-variant)] bg-[var(--vds-m3-color-surface)] px-2.5 text-sm text-[var(--vds-m3-color-on-surface)] outline-none placeholder:text-[var(--vds-m3-color-on-surface-variant)] focus-visible:border-[var(--vds-m3-color-primary)] focus-visible:ring-2 focus-visible:ring-[color-mix(in_srgb,var(--vds-m3-color-primary)_20%,transparent)]"
          />
          {selectAll && <button type="button" className="mb-1 w-full rounded px-2 py-1 text-left text-sm font-medium text-[var(--vds-m3-color-primary)] focus-visible:outline-2" onClick={() => {
            const available = filteredOptions.filter(o => !o.disabled).map(o => o.value);
            const all = available.every(v => selectedSet.has(v));
            const next = all ? selected.filter(v => !available.includes(v)) : [...selected, ...available.filter(v => !selectedSet.has(v))].slice(0, maxSelected ?? Infinity);
            if (value === undefined) setInternalValue(next);
            onChange?.(next);
          }}>{filteredOptions.filter(o => !o.disabled).every(o => selectedSet.has(o.value)) ? "Deselect all" : "Select all"}</button>}
          <div id={listboxId} role="listbox" aria-label={label} aria-multiselectable="true" className="max-h-52 overflow-y-auto">
            {filteredOptions.length === 0 && <p role="status" className="px-2.5 py-3 text-sm text-[var(--vds-m3-color-on-surface-variant)]">No matching options</p>}
            {filteredOptions.map((option, index) => {
              const isSelected = selectedSet.has(option.value);
              const optionDisabled = !!option.disabled || (!isSelected && !canAdd);
              return (
                <div
                  key={option.value}
                  id={listboxId + "-option-" + index}
                  role="option"
                  aria-selected={isSelected}
                  aria-disabled={optionDisabled || undefined}
                  onMouseDown={(event) => event.preventDefault()}
                  onMouseEnter={() => {
                    if (!optionDisabled) setActiveIndex(enabledOptions.findIndex((item) => item.value === option.value));
                  }}
                  onClick={() => toggleOption(option)}
                  className={cn(
                    "flex min-h-9 w-full items-center justify-between gap-3 rounded-md px-2.5 py-2 text-left text-sm transition-colors hover:bg-[var(--vds-m3-color-surface-container)]",
                    activeOption?.value === option.value && "bg-[var(--vds-m3-color-surface-container)]",
                    optionDisabled && "cursor-not-allowed opacity-40",
                    isSelected ? "font-semibold text-[var(--vds-m3-color-on-surface)]" : "text-[var(--vds-m3-color-on-surface-variant)]",
                  )}
                >
                  {option.label}
                  {isSelected ? <Check aria-hidden="true" className="size-4 text-[var(--vds-m3-color-primary)]" /> : <Square aria-hidden="true" className="size-4 text-[var(--vds-m3-color-on-surface-variant)]" />}
                </div>
              );
            })}
          </div>
          <div className="mt-2 flex items-center justify-between border-t border-[var(--vds-m3-color-outline-variant)] pt-2">
            <span className="text-xs text-[var(--vds-m3-color-on-surface-variant)]">{selected.length} selected</span>
            <button type="button" onClick={() => close(true)} className="rounded-md px-2 py-1 text-xs font-medium text-[var(--vds-m3-color-primary)] hover:bg-[var(--vds-m3-color-surface-container)] focus-visible:outline-2 focus-visible:outline-[var(--vds-m3-color-primary)]">Done</button>
          </div>
        </div>
      )}

      {(helperText || error) && <p id={hintId} className={cn("text-xs", error ? "text-[var(--vds-m3-color-error)]" : "text-[var(--vds-m3-color-on-surface-variant)]")}>{error ?? helperText}</p>}
    </div>
  );
}
