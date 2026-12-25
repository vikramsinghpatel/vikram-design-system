import { useEffect, useId, useLayoutEffect, useRef, useState, type ChangeEvent, type CSSProperties, type KeyboardEvent as ReactKeyboardEvent } from "react";
import { createPortal } from "react-dom";
import { CalendarDays, ChevronLeft, ChevronRight, Search, Upload } from "lucide-react";
import { cn } from "../../../lib/cn";

export type ToggleGroupOption = { label: string; value: string; disabled?: boolean };

function dateKey(date: Date) {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0");
  return `${year}-${month}-${day}`;
}

export type DatePickerProps = { label: string; value?: string; defaultValue?: string; onChange?: (value: string) => void; min?: string; max?: string; helperText?: string; error?: string; name?: string; required?: boolean; disabled?: boolean; };

export function DatePicker({
  label,
  value,
  defaultValue = "",
  onChange,
  min,
  max,
  helperText,
  error,
  name,
  required,
  disabled,
}: DatePickerProps) {
  const id = useId();
  const rootRef = useRef<HTMLDivElement>(null);
  const triggerRef = useRef<HTMLButtonElement>(null);
  const popupRef = useRef<HTMLDivElement>(null);
  const dayRefs = useRef<Map<string, HTMLButtonElement>>(new Map());
  const focusDayRef = useRef(false);
  const [internalValue, setInternalValue] = useState(defaultValue);
  const selectedValue = value ?? internalValue;
  const [open, setOpen] = useState(false);
  const [focusedDate, setFocusedDate] = useState("");
  const [nativeInvalid, setNativeInvalid] = useState(false);
  const [month, setMonth] = useState(() => {
    const parsed = selectedValue ? new Date(`${selectedValue}T12:00:00`) : new Date();
    const initial = selectedValue && !Number.isNaN(parsed.getTime()) && dateKey(parsed) === selectedValue ? parsed : new Date();
    return new Date(initial.getFullYear(), initial.getMonth(), 1);
  });
  const [popupStyle, setPopupStyle] = useState<CSSProperties>({});
  const hintId = `${id}-hint`;

  useEffect(() => {
    const form = rootRef.current?.closest("form");
    if (!form) return;
    const onReset = (event: Event) => {
      queueMicrotask(() => {
        if (event.defaultPrevented || value !== undefined) return;
        setInternalValue(defaultValue);
        const parsed = defaultValue ? new Date(`${defaultValue}T12:00:00`) : new Date();
        const initial = defaultValue && !Number.isNaN(parsed.getTime()) && dateKey(parsed) === defaultValue ? parsed : new Date();
        setMonth(new Date(initial.getFullYear(), initial.getMonth(), 1));
        setFocusedDate(defaultValue || dateKey(new Date()));
        setNativeInvalid(false);
        setOpen(false);
      });
    };
    form.addEventListener("reset", onReset);
    return () => form.removeEventListener("reset", onReset);
  }, [defaultValue, value]);

  const isValidDate = (key: string) => {
    const parsed = new Date(`${key}T12:00:00`);
    return !Number.isNaN(parsed.getTime()) && dateKey(parsed) === key;
  };
  const isDateDisabled = (key: string) => (!!min && key < min) || (!!max && key > max);
  const selectedDate = isValidDate(selectedValue) ? new Date(`${selectedValue}T12:00:00`) : undefined;
  const firstWeekday = new Date(month.getFullYear(), month.getMonth(), 1).getDay();
  const daysInMonth = new Date(month.getFullYear(), month.getMonth() + 1, 0).getDate();
  const firstEnabledDate = Array.from({ length: daysInMonth }, (_, index) => dateKey(new Date(month.getFullYear(), month.getMonth(), index + 1))).find((key) => !isDateDisabled(key));
  const cells = Array.from({ length: 42 }, (_, index) => {
    const day = index - firstWeekday + 1;
    return day > 0 && day <= daysInMonth ? new Date(month.getFullYear(), month.getMonth(), day) : null;
  });
  const monthLabel = new Intl.DateTimeFormat(undefined, { month: "long", year: "numeric" }).format(month);
  const currentYear = new Date().getFullYear();
  const minYear = min ? Number(min.slice(0, 4)) : currentYear - 100;
  const maxYear = max ? Number(max.slice(0, 4)) : currentYear + 100;
  const yearOptions = Array.from({ length: Math.max(1, maxYear - minYear + 1) }, (_, index) => minYear + index);
  const monthOptions = Array.from({ length: 12 }, (_, index) => ({
    value: String(index),
    label: new Intl.DateTimeFormat("en", { month: "long" }).format(new Date(2020, index, 1)),
  })).filter((option) => {
    const firstDay = dateKey(new Date(month.getFullYear(), Number(option.value), 1));
    const lastDay = dateKey(new Date(month.getFullYear(), Number(option.value) + 1, 0));
    return (!min || lastDay >= min) && (!max || firstDay <= max);
  });
  const canGoPrevious = !min || dateKey(new Date(month.getFullYear(), month.getMonth(), 0)) >= min;
  const canGoNext = !max || dateKey(new Date(month.getFullYear(), month.getMonth() + 1, 1)) <= max;
  const displayValue = selectedDate
    ? new Intl.DateTimeFormat(undefined, { day: "numeric", month: "short", year: "numeric" }).format(selectedDate)
    : "Choose a date";
  const todayKey = dateKey(new Date());

  useEffect(() => {
    if (!open) return;
    const onPointerDown = (event: PointerEvent) => {
      const target = event.target as Node;
      if (rootRef.current?.contains(target) || popupRef.current?.contains(target)) return;
      setOpen(false);
    };
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        event.preventDefault();
        setOpen(false);
        triggerRef.current?.focus();
      }
    };
    const onFocusIn = (event: FocusEvent) => {
      const target = event.target as Node;
      if (rootRef.current?.contains(target) || popupRef.current?.contains(target)) return;
      setOpen(false);
    };
    document.addEventListener("pointerdown", onPointerDown);
    document.addEventListener("keydown", onKeyDown);
    document.addEventListener("focusin", onFocusIn);
    return () => {
      document.removeEventListener("pointerdown", onPointerDown);
      document.removeEventListener("keydown", onKeyDown);
      document.removeEventListener("focusin", onFocusIn);
    };
  }, [open]);

  useLayoutEffect(() => {
    if (!open || !triggerRef.current) return;
    const rect = triggerRef.current.getBoundingClientRect();
    const below = window.innerHeight - rect.bottom - 12;
    const above = rect.top - 12;
    const placeAbove = below < 300 && above > below;
    setPopupStyle({
      position: "fixed",
      left: Math.max(8, Math.min(rect.left, window.innerWidth - rect.width - 8)),
      width: Math.min(rect.width, window.innerWidth - 16),
      top: placeAbove ? undefined : rect.bottom + 4,
      bottom: placeAbove ? window.innerHeight - rect.top + 4 : undefined,
      maxHeight: Math.max(180, Math.min(340, placeAbove ? above : below)),
      zIndex: 1000,
    });
    const updatePosition = () => {
      const nextRect = triggerRef.current?.getBoundingClientRect();
      if (!nextRect) return;
      setPopupStyle((current) => ({
        ...current,
        left: Math.max(8, Math.min(nextRect.left, window.innerWidth - nextRect.width - 8)),
        width: Math.min(nextRect.width, window.innerWidth - 16),
      }));
    };
    window.addEventListener("resize", updatePosition);
    window.addEventListener("scroll", updatePosition, true);
    return () => {
      window.removeEventListener("resize", updatePosition);
      window.removeEventListener("scroll", updatePosition, true);
    };
  }, [open]);

  useEffect(() => {
    if (!open || !focusDayRef.current) return;
    focusDayRef.current = false;
    const frame = requestAnimationFrame(() => {
      const target = dayRefs.current.get(focusedDate);
      if (target && !target.disabled) target.focus();
      else popupRef.current?.querySelector<HTMLElement>("select, button:not(:disabled)")?.focus();
    });
    return () => cancelAnimationFrame(frame);
  }, [open, month, focusedDate]);

  const chooseDate = (date: Date) => {
    const next = dateKey(date);
    if (isDateDisabled(next)) return;
    if (value === undefined) setInternalValue(next);
    onChange?.(next);
    setNativeInvalid(false);
    setOpen(false);
    triggerRef.current?.focus();
  };

  const moveFocus = (date: Date) => {
    const nextKey = dateKey(date);
    focusDayRef.current = true;
    setFocusedDate(nextKey);
    setMonth(new Date(date.getFullYear(), date.getMonth(), 1));
  };

  const handleDayKeyDown = (event: ReactKeyboardEvent<HTMLButtonElement>, date: Date) => {
    let next: Date | undefined;
    if (event.key === "ArrowRight") next = new Date(date.getFullYear(), date.getMonth(), date.getDate() + 1);
    if (event.key === "ArrowLeft") next = new Date(date.getFullYear(), date.getMonth(), date.getDate() - 1);
    if (event.key === "ArrowDown") next = new Date(date.getFullYear(), date.getMonth(), date.getDate() + 7);
    if (event.key === "ArrowUp") next = new Date(date.getFullYear(), date.getMonth(), date.getDate() - 7);
    if (event.key === "Home") next = new Date(date.getFullYear(), date.getMonth(), date.getDate() - date.getDay());
    if (event.key === "End") next = new Date(date.getFullYear(), date.getMonth(), date.getDate() + (6 - date.getDay()));
    if (event.key === "PageUp") next = new Date(date.getFullYear(), date.getMonth() - 1, date.getDate());
    if (event.key === "PageDown") next = new Date(date.getFullYear(), date.getMonth() + 1, date.getDate());
    if (!next) return;
    event.preventDefault();
    const direction = next.getTime() < date.getTime() ? -1 : 1;
    for (let attempt = 0; attempt < 366; attempt += 1) {
      if (!isDateDisabled(dateKey(next))) { moveFocus(next); return; }
      next = new Date(next.getFullYear(), next.getMonth(), next.getDate() + direction);
    }
  };

  return <div ref={rootRef} className="min-w-0 space-y-1.5">
    <label htmlFor={id} className="block text-sm font-medium text-[var(--vds-m3-color-on-surface)]">{label}</label>
    <button
      ref={triggerRef}
      id={id}
      type="button"
      disabled={disabled}
      aria-haspopup="dialog"
      aria-expanded={open}
      aria-controls={`${id}-calendar`}
      aria-invalid={!!error || nativeInvalid || undefined}
      aria-required={required || undefined}
      aria-describedby={helperText || error ? hintId : undefined}
      onClick={() => {
        if (!open) {
          const today = new Date();
          const initialKey = selectedDate && !isDateDisabled(selectedValue) ? selectedValue : min && dateKey(today) < min ? min : max && dateKey(today) > max ? max : dateKey(today);
          const parsed = new Date(initialKey + "T12:00:00");
          const initial = Number.isNaN(parsed.getTime()) ? today : parsed;
          focusDayRef.current = true;
          setMonth(new Date(initial.getFullYear(), initial.getMonth(), 1));
          setFocusedDate(dateKey(initial));
        }
        setOpen((current) => !current);
      }}
      className={cn("flex h-10 w-full items-center justify-between gap-3 rounded-[var(--vds-m3-shape-medium)] border border-[var(--vds-m3-color-outline-variant)] bg-[var(--vds-m3-color-surface)] px-3 text-left text-sm text-[var(--vds-m3-color-on-surface)] outline-none transition-colors hover:bg-[var(--vds-m3-color-surface-container)] focus-visible:border-[var(--vds-m3-color-primary)] focus-visible:ring-2 focus-visible:ring-[color-mix(in_srgb,var(--vds-m3-color-primary)_20%,transparent)] disabled:cursor-not-allowed disabled:opacity-50", error && "border-[var(--vds-m3-color-error)]")}
    >
      <span className={selectedDate ? "min-w-0 truncate" : "min-w-0 truncate text-[var(--vds-m3-color-on-surface-variant)]"}>{displayValue}</span>
      <CalendarDays aria-hidden="true" className="size-4 shrink-0 text-[var(--vds-m3-color-on-surface-variant)]" />
    </button>
    {name && <input type="hidden" name={name} value={selectedValue} disabled={disabled} />}
    {required && <input type="text" tabIndex={-1} aria-label={`${label} is required`} required disabled={disabled} value={selectedValue} onChange={() => undefined} onInvalid={() => { setNativeInvalid(true); triggerRef.current?.focus(); }} className="sr-only" />}
    {open && createPortal(<div ref={popupRef} id={`${id}-calendar`} role="dialog" aria-label={label} style={popupStyle} className="overflow-y-auto rounded-lg border border-[var(--vds-m3-color-outline-variant)] bg-[var(--vds-m3-color-surface)] p-3 shadow-[var(--vds-m3-elevation-shadow-level2)]">
      <div className="mb-3 flex items-center justify-between gap-2">
        <button type="button" aria-label="Previous month" disabled={!canGoPrevious} onClick={() => { const next = new Date(month.getFullYear(), month.getMonth() - 1, 1); setMonth(next); setFocusedDate(dateKey(next)); }} className="flex size-8 items-center justify-center rounded-md text-[var(--vds-m3-color-on-surface-variant)] hover:bg-[var(--vds-m3-color-surface-container)] hover:text-[var(--vds-m3-color-on-surface)] focus-visible:outline-2 focus-visible:outline-[var(--vds-m3-color-primary)] disabled:cursor-not-allowed disabled:opacity-30"><ChevronLeft aria-hidden="true" className="size-4" /></button>
        <div className="flex min-w-0 items-center gap-1.5">
          <label className="sr-only" htmlFor={`${id}-month`}>Month</label>
          <select
            id={`${id}-month`}
            aria-label="Month"
            value={String(month.getMonth())}
            onChange={(event) => {
              const next = new Date(month.getFullYear(), Number(event.currentTarget.value), 1);
              setMonth(next);
              setFocusedDate(dateKey(next));
            }}
            className="max-w-[7.5rem] rounded-md border border-[var(--vds-m3-color-outline-variant)] bg-[var(--vds-m3-color-surface)] px-2 py-1.5 text-xs font-semibold text-[var(--vds-m3-color-on-surface)] focus-visible:outline-2 focus-visible:outline-[var(--vds-m3-color-primary)]"
          >
            {monthOptions.map((option) => <option key={option.value} value={option.value}>{option.label}</option>)}
          </select>
          <label className="sr-only" htmlFor={`${id}-year`}>Year</label>
          <select
            id={`${id}-year`}
            aria-label="Year"
            value={String(month.getFullYear())}
            onChange={(event) => {
              const next = new Date(Number(event.currentTarget.value), month.getMonth(), 1);
              setMonth(next);
              setFocusedDate(dateKey(next));
            }}
            className="w-[5.25rem] rounded-md border border-[var(--vds-m3-color-outline-variant)] bg-[var(--vds-m3-color-surface)] px-2 py-1.5 text-xs font-semibold text-[var(--vds-m3-color-on-surface)] focus-visible:outline-2 focus-visible:outline-[var(--vds-m3-color-primary)]"
          >
            {yearOptions.map((year) => <option key={year} value={year}>{year}</option>)}
          </select>
        </div>
        <button type="button" aria-label="Next month" disabled={!canGoNext} onClick={() => { const next = new Date(month.getFullYear(), month.getMonth() + 1, 1); setMonth(next); setFocusedDate(dateKey(next)); }} className="flex size-8 items-center justify-center rounded-md text-[var(--vds-m3-color-on-surface-variant)] hover:bg-[var(--vds-m3-color-surface-container)] hover:text-[var(--vds-m3-color-on-surface)] focus-visible:outline-2 focus-visible:outline-[var(--vds-m3-color-primary)] disabled:cursor-not-allowed disabled:opacity-30"><ChevronRight aria-hidden="true" className="size-4" /></button>
      </div>
      <div role="group" aria-label={monthLabel} className="grid grid-cols-7 gap-1 text-center">
        {["Su", "Mo", "Tu", "We", "Th", "Fr", "Sa"].map((day) => <span key={day} className="py-1 text-xs font-medium text-[var(--vds-m3-color-on-surface-variant)]">{day}</span>)}
        {cells.map((date, index) => {
          if (!date) return <span key={index} aria-hidden="true" />;
          const key = dateKey(date);
          const isSelected = key === selectedValue;
          const isToday = key === todayKey;
          const isDisabled = isDateDisabled(key);
          return <div key={key}>
            <button
              ref={(node) => { if (node) dayRefs.current.set(key, node); else dayRefs.current.delete(key); }}
              type="button"
              disabled={isDisabled}
              aria-label={new Intl.DateTimeFormat(undefined, { weekday: "long", month: "long", day: "numeric", year: "numeric" }).format(date)}
              aria-current={isToday ? "date" : undefined}
              aria-pressed={isSelected}
              tabIndex={key === (focusedDate && !isDateDisabled(focusedDate) ? focusedDate : firstEnabledDate) ? 0 : -1}
              onFocus={() => setFocusedDate(key)}
              onKeyDown={(event) => handleDayKeyDown(event, date)}
              onClick={() => chooseDate(date)}
              className={"flex aspect-square w-full items-center justify-center rounded-md text-xs tabular-nums transition-colors focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-[var(--vds-m3-color-primary)] disabled:cursor-not-allowed disabled:opacity-25 " + (isSelected ? "bg-[var(--vds-m3-color-primary)] text-on-primary font-semibold" : isToday ? "border border-[var(--vds-m3-color-primary)]/40 text-[var(--vds-m3-color-primary)]" : "text-[var(--vds-m3-color-on-surface)] hover:bg-[var(--vds-m3-color-surface-container)]")}
            >
              {date.getDate()}
            </button>
          </div>;
        })}
      </div>
      <div className="mt-3 flex items-center justify-between border-t border-[var(--vds-m3-color-outline-variant)] pt-2">
        <button type="button" disabled={isDateDisabled(todayKey)} onClick={() => chooseDate(new Date())} className="rounded-md px-2 py-1.5 text-xs font-medium text-[var(--vds-m3-color-primary)] hover:bg-[var(--vds-m3-color-primary)]/5 disabled:opacity-40">Today</button>
        {selectedValue && <button type="button" onClick={() => { if (value === undefined) setInternalValue(""); onChange?.(""); setNativeInvalid(false); setOpen(false); triggerRef.current?.focus(); }} className="rounded-md px-2 py-1.5 text-xs text-[var(--vds-m3-color-on-surface-variant)] hover:bg-[var(--vds-m3-color-surface-container)]">Clear</button>}
      </div>
    </div>, triggerRef.current?.closest("dialog") ?? document.body)}
    {(helperText || error) && <p id={hintId} className={cn("text-xs", error ? "text-[var(--vds-m3-color-error)]" : "text-[var(--vds-m3-color-on-surface-variant)]")}>{error ?? helperText}</p>}
  </div>;
}

// Custom controls must also follow native form reset for uncontrolled values.
function useFormReset<T, E extends HTMLElement>(value: T | undefined, defaultValue: T, reset: (value: T) => void) {
  const ref = useRef<E | null>(null);
  const initial = useRef(defaultValue);
  useEffect(() => {
    const form = ref.current?.closest("form");
    if (!form) return;
    const handleReset = (event: Event) => {
      queueMicrotask(() => {
        if (!event.defaultPrevented && value === undefined) reset(initial.current);
      });
    };
    form.addEventListener("reset", handleReset);
    return () => form.removeEventListener("reset", handleReset);
  }, [value, reset]);
  return ref;
}

export type SliderProps = { label: string; value?: number; defaultValue?: number; min?: number; max?: number; step?: number; onChange?: (value: number) => void; disabled?: boolean };
export function Slider({ label, value, defaultValue = 50, min = 0, max = 100, step = 1, onChange, disabled }: SliderProps) {
  const id = useId();
  const [internalValue, setInternalValue] = useState(defaultValue);
  const selectedValue = value ?? internalValue;
  const resetRef = useFormReset<number, HTMLInputElement>(value, defaultValue, setInternalValue);
  return <div className="space-y-2"><div className="flex items-center justify-between"><label htmlFor={id} className="text-xs font-medium text-[var(--vds-m3-color-on-surface)]">{label}</label><output htmlFor={id} className="text-xs tabular-nums text-[var(--vds-m3-color-on-surface-variant)]">{selectedValue}</output></div><input ref={resetRef} id={id} type="range" min={min} max={max} step={step} value={selectedValue} disabled={disabled} onChange={(event) => { const nextValue = Number(event.currentTarget.value); if (value === undefined) setInternalValue(nextValue); onChange?.(nextValue); }} className="w-full accent-[var(--vds-m3-color-primary)] disabled:opacity-50" /></div>;
}

export type SearchInputProps = { label?: string; value?: string; defaultValue?: string; onChange?: (value: string) => void; placeholder?: string; className?: string };
export function SearchInput({ label = "Search", value, defaultValue = "", onChange, placeholder = "Search…", className }: SearchInputProps) {
  const id = useId();
  const [internalValue, setInternalValue] = useState(defaultValue);
  const selectedValue = value ?? internalValue;
  const resetRef = useFormReset<string, HTMLInputElement>(value, defaultValue, setInternalValue);
  return <div className={cn("relative", className)}><label htmlFor={id} className="sr-only">{label}</label><Search aria-hidden="true" className="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-[var(--vds-m3-color-on-surface-variant)]" /><input ref={resetRef} id={id} type="search" value={selectedValue} onChange={(event) => { if (value === undefined) setInternalValue(event.currentTarget.value); onChange?.(event.currentTarget.value); }} placeholder={placeholder} className="h-10 w-full rounded-[var(--vds-m3-shape-medium)] border border-[var(--vds-m3-color-outline-variant)] bg-[var(--vds-m3-color-surface)] py-2 pl-9 pr-3 text-sm text-[var(--vds-m3-color-on-surface)] outline-none placeholder:text-[var(--vds-m3-color-on-surface-variant)] focus-visible:border-[var(--vds-m3-color-primary)] focus-visible:ring-2 focus-visible:ring-[color-mix(in_srgb,var(--vds-m3-color-primary)_20%,transparent)]" /></div>;
}

export type FileUploadProps = { label: string; accept?: string; multiple?: boolean; helperText?: string; error?: string; name?: string; required?: boolean; onFilesChange?: (files: File[]) => void; disabled?: boolean; className?: string };

export function FileUpload({
  label,
  accept,
  multiple = false,
  helperText,
  error,
  name,
  required,
  onFilesChange,
  disabled,
  className,
}: {
  label: string;
  accept?: string;
  multiple?: boolean;
  helperText?: string;
  error?: string;
  name?: string;
  required?: boolean;
  onFilesChange?: (files: File[]) => void;
  disabled?: boolean;
  className?: string;
}) {
  const id = useId();
  const hintId = `${id}-hint`;
  const inputRef = useRef<HTMLInputElement>(null);
  const [selectedFiles, setSelectedFiles] = useState<File[]>([]);

  useEffect(() => {
    const form = inputRef.current?.closest("form");
    if (!form) return;

    const handleReset = (event: Event) => {
      queueMicrotask(() => {
        if (event.defaultPrevented) return;
        setSelectedFiles([]);
        onFilesChange?.([]);
      });
    };

    form.addEventListener("reset", handleReset);
    return () => form.removeEventListener("reset", handleReset);
  }, [onFilesChange]);

  const handleChange = (event: ChangeEvent<HTMLInputElement>) => {
    const files = Array.from(event.currentTarget.files ?? []);
    setSelectedFiles(files);
    onFilesChange?.(files);
  };

  return (
    <div className={cn("space-y-2", className)}>
      <label
        htmlFor={id}
        className={cn(
          "flex cursor-pointer flex-col items-center rounded-lg border border-dashed border-[var(--vds-m3-color-outline-variant)] bg-[var(--vds-m3-color-surface)] px-5 py-7 text-center transition-colors hover:bg-[var(--vds-m3-color-surface-container)] has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-offset-2 has-[:focus-visible]:outline-[var(--vds-m3-color-primary)]",
          disabled && "cursor-not-allowed opacity-50",
          error && "border-[var(--vds-m3-color-error)]",
        )}
      >
        <input
          ref={inputRef}
          id={id}
          type="file"
          name={name}
          accept={accept}
          multiple={multiple}
          required={required}
          disabled={disabled}
          aria-invalid={!!error || undefined}
          aria-describedby={helperText || error ? hintId : undefined}
          onChange={handleChange}
          className="sr-only"
        />
        <Upload aria-hidden="true" className="size-6 text-[var(--vds-m3-color-on-surface-variant)]" />
        <span className="mt-2 text-sm font-medium">{label}</span>
      </label>
      {selectedFiles.length > 0 && (
        <ul aria-live="polite" className="space-y-1 text-xs text-[var(--vds-m3-color-on-surface-variant)]">
          {selectedFiles.map((file, index) => <li key={`${file.name}-${index}`}>{file.name}</li>)}
        </ul>
      )}
      {(helperText || error) && <p id={hintId} className={cn("text-xs", error ? "text-[var(--vds-m3-color-error)]" : "text-[var(--vds-m3-color-on-surface-variant)]")}>{error ?? helperText}</p>}
    </div>
  );
}

export type ToggleGroupProps = { label: string; options: ToggleGroupOption[]; value?: string; defaultValue?: string; onChange?: (value: string) => void; disabled?: boolean };
export function ToggleGroup({ label, options, value, defaultValue = "", onChange, disabled }: ToggleGroupProps) {
  const id = useId();
  const [internalValue, setInternalValue] = useState(defaultValue);
  const selectedValue = value ?? internalValue;
  const resetRef = useFormReset<string, HTMLFieldSetElement>(value, defaultValue, setInternalValue);
  return <fieldset ref={resetRef} disabled={disabled} className="space-y-2"><legend className="text-xs font-medium text-[var(--vds-m3-color-on-surface)]">{label}</legend><div id={id} role="group" aria-label={label} className="inline-flex flex-wrap rounded-lg border border-[var(--vds-m3-color-outline-variant)] bg-[var(--vds-m3-color-surface-container)] p-1">{options.map((option) => <button key={option.value} type="button" disabled={option.disabled} aria-pressed={selectedValue === option.value} onClick={() => { if (value === undefined) setInternalValue(option.value); onChange?.(option.value); }} className={cn("min-h-8 rounded-md px-3 text-xs font-medium transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--vds-m3-color-primary)] disabled:cursor-not-allowed disabled:opacity-40", selectedValue === option.value ? "bg-[var(--vds-m3-color-surface)] text-[var(--vds-m3-color-on-surface)] shadow-sm" : "text-[var(--vds-m3-color-on-surface-variant)] hover:text-[var(--vds-m3-color-on-surface)]")}>{option.label}</button>)}</div></fieldset>;
}
