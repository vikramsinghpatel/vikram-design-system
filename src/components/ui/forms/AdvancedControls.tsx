import { useEffect, useId, useLayoutEffect, useRef, useState, type ChangeEvent, type CSSProperties } from "react";
import { createPortal } from "react-dom";
import { cn } from "../../../lib/cn";

type Option = { label: string; value: string; disabled?: boolean };

function dateKey(date: Date) {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0");
  return `${year}-${month}-${day}`;
}

export function DatePicker({ label, value, defaultValue = "", onChange, min, max, helperText, disabled }: { label: string; value?: string; defaultValue?: string; onChange?: (value: string) => void; min?: string; max?: string; helperText?: string; disabled?: boolean }) {
  const id = useId();
  const rootRef = useRef<HTMLDivElement>(null);
  const triggerRef = useRef<HTMLButtonElement>(null);
  const popupRef = useRef<HTMLDivElement>(null);
  const [internalValue, setInternalValue] = useState(defaultValue);
  const selectedValue = value ?? internalValue;
  const [open, setOpen] = useState(false);
  const [month, setMonth] = useState(() => {
    const initial = selectedValue ? new Date(`${selectedValue}T12:00:00`) : new Date();
    return new Date(initial.getFullYear(), initial.getMonth(), 1);
  });
  const [popupStyle, setPopupStyle] = useState<CSSProperties>({});

  useEffect(() => {
    if (!open) return;
    const onPointerDown = (event: PointerEvent) => {
      const target = event.target as Node;
      if (rootRef.current?.contains(target) || popupRef.current?.contains(target)) return;
      setOpen(false);
    };
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setOpen(false);
        triggerRef.current?.focus();
      }
    };
    document.addEventListener("pointerdown", onPointerDown);
    document.addEventListener("keydown", onKeyDown);
    return () => {
      document.removeEventListener("pointerdown", onPointerDown);
      document.removeEventListener("keydown", onKeyDown);
    };
  }, [open]);

  useLayoutEffect(() => {
    if (!open || !triggerRef.current) return;
    const updatePosition = () => {
      const rect = triggerRef.current?.getBoundingClientRect();
      if (!rect) return;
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
    };
    updatePosition();
    window.addEventListener("resize", updatePosition);
    window.addEventListener("scroll", updatePosition, true);
    return () => {
      window.removeEventListener("resize", updatePosition);
      window.removeEventListener("scroll", updatePosition, true);
    };
  }, [open]);

  const selectedDate = selectedValue ? new Date(`${selectedValue}T12:00:00`) : undefined;
  const firstWeekday = new Date(month.getFullYear(), month.getMonth(), 1).getDay();
  const daysInMonth = new Date(month.getFullYear(), month.getMonth() + 1, 0).getDate();
  const cells = Array.from({ length: 42 }, (_, index) => {
    const day = index - firstWeekday + 1;
    return day > 0 && day <= daysInMonth ? new Date(month.getFullYear(), month.getMonth(), day) : null;
  });
  const monthLabel = new Intl.DateTimeFormat("en", { month: "long", year: "numeric" }).format(month);
  const displayValue = selectedDate
    ? new Intl.DateTimeFormat("en", { day: "numeric", month: "short", year: "numeric" }).format(selectedDate)
    : "Choose a date";

  const chooseDate = (date: Date) => {
    const next = dateKey(date);
    if (value === undefined) setInternalValue(next);
    onChange?.(next);
    setOpen(false);
    triggerRef.current?.focus();
  };

  return <div ref={rootRef} className="min-w-0 space-y-1.5">
    <label htmlFor={id} className="block text-xs font-medium text-foreground">{label}</label>
    <button ref={triggerRef} id={id} type="button" disabled={disabled} aria-haspopup="dialog" aria-expanded={open} aria-controls={`${id}-calendar`} onClick={() => setOpen((current) => !current)} className="flex h-10 w-full items-center justify-between gap-3 rounded-[var(--radius-control)] border border-border bg-surface px-3 text-left text-sm text-foreground outline-none transition-colors hover:bg-surface-muted focus-visible:border-focus focus-visible:ring-2 focus-visible:ring-focus/20 disabled:cursor-not-allowed disabled:opacity-50">
      <span className={selectedValue ? "min-w-0 truncate" : "min-w-0 truncate text-foreground-tertiary"}>{displayValue}</span>
      <span aria-hidden="true" className="material-symbols-rounded shrink-0 text-base text-foreground-tertiary">calendar_today</span>
    </button>
    {open && createPortal(<div ref={popupRef} id={`${id}-calendar`} role="dialog" aria-label={label} style={popupStyle} className="overflow-y-auto rounded-lg border border-border bg-surface p-3 shadow-[var(--elevation-overlay)]">
      <div className="mb-3 flex items-center justify-between gap-2">
        <button type="button" aria-label="Previous month" onClick={() => setMonth((current) => new Date(current.getFullYear(), current.getMonth() - 1, 1))} className="flex size-8 items-center justify-center rounded-md text-foreground-secondary hover:bg-surface-muted hover:text-foreground focus-visible:outline-2 focus-visible:outline-focus"><span className="material-symbols-rounded text-lg">chevron_left</span></button>
        <p className="text-xs font-semibold">{monthLabel}</p>
        <button type="button" aria-label="Next month" onClick={() => setMonth((current) => new Date(current.getFullYear(), current.getMonth() + 1, 1))} className="flex size-8 items-center justify-center rounded-md text-foreground-secondary hover:bg-surface-muted hover:text-foreground focus-visible:outline-2 focus-visible:outline-focus"><span className="material-symbols-rounded text-lg">chevron_right</span></button>
      </div>
      <div className="grid grid-cols-7 gap-1 text-center">
        {["Su", "Mo", "Tu", "We", "Th", "Fr", "Sa"].map((day) => <span key={day} className="py-1 text-[10px] font-medium text-foreground-tertiary">{day}</span>)}
        {cells.map((date, index) => {
          if (!date) return <span key={index} />;
          const key = dateKey(date);
          const isSelected = key === selectedValue;
          const isToday = key === dateKey(new Date());
          const isDisabled = (!!min && key < min) || (!!max && key > max);
          return <button key={key} type="button" disabled={isDisabled} aria-pressed={isSelected} onClick={() => chooseDate(date)} className={"flex aspect-square items-center justify-center rounded-md text-xs tabular-nums transition-colors focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-focus disabled:cursor-not-allowed disabled:opacity-25 " + (isSelected ? "bg-primary text-on-primary font-semibold" : isToday ? "border border-primary/40 text-primary" : "text-foreground hover:bg-surface-muted")}>{date.getDate()}</button>;
        })}
      </div>
      <div className="mt-3 flex items-center justify-between border-t border-border pt-2">
        <button type="button" onClick={() => chooseDate(new Date())} className="rounded-md px-2 py-1.5 text-[11px] font-medium text-primary hover:bg-primary/5">Today</button>
        {selectedValue && <button type="button" onClick={() => { if (value === undefined) setInternalValue(""); onChange?.(""); setOpen(false); }} className="rounded-md px-2 py-1.5 text-[11px] text-foreground-secondary hover:bg-surface-muted">Clear</button>}
      </div>
    </div>, document.body)}
    {helperText && <p className="text-xs text-foreground-secondary">{helperText}</p>}
  </div>;
}

export function Slider({ label, value, defaultValue = 50, min = 0, max = 100, step = 1, onChange, disabled }: { label: string; value?: number; defaultValue?: number; min?: number; max?: number; step?: number; onChange?: (value: number) => void; disabled?: boolean }) {
  const id = useId();
  const [internalValue, setInternalValue] = useState(defaultValue);
  const selectedValue = value ?? internalValue;
  return <div className="space-y-2"><div className="flex items-center justify-between"><label htmlFor={id} className="text-xs font-medium text-foreground">{label}</label><output htmlFor={id} className="text-xs tabular-nums text-foreground-secondary">{selectedValue}</output></div><input id={id} type="range" min={min} max={max} step={step} value={selectedValue} disabled={disabled} onChange={(event) => { const nextValue = Number(event.currentTarget.value); if (value === undefined) setInternalValue(nextValue); onChange?.(nextValue); }} className="w-full accent-primary disabled:opacity-50" /></div>;
}

export function SearchInput({ label = "Search", value, defaultValue = "", onChange, placeholder = "Search…", className }: { label?: string; value?: string; defaultValue?: string; onChange?: (value: string) => void; placeholder?: string; className?: string }) {
  const id = useId();
  const [internalValue, setInternalValue] = useState(defaultValue);
  const selectedValue = value ?? internalValue;
  return <div className={cn("relative", className)}><label htmlFor={id} className="sr-only">{label}</label><span aria-hidden="true" className="material-symbols-rounded pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-base text-foreground-tertiary">search</span><input id={id} type="search" value={selectedValue} onChange={(event) => { if (value === undefined) setInternalValue(event.currentTarget.value); onChange?.(event.currentTarget.value); }} placeholder={placeholder} className="h-10 w-full rounded-[var(--radius-control)] border border-border bg-surface py-2 pl-9 pr-3 text-sm text-foreground outline-none placeholder:text-foreground-tertiary focus-visible:border-focus focus-visible:ring-2 focus-visible:ring-focus/20" /></div>;
}

export function FileUpload({ label, accept, multiple = false, helperText, onFilesChange, disabled }: { label: string; accept?: string; multiple?: boolean; helperText?: string; onFilesChange?: (files: File[]) => void; disabled?: boolean }) {
  const id = useId();
  const handleChange = (event: ChangeEvent<HTMLInputElement>) => onFilesChange?.(Array.from(event.currentTarget.files ?? []));
  return <div className="space-y-1.5"><label htmlFor={id} className={cn("flex cursor-pointer flex-col items-center rounded-lg border border-dashed border-border bg-surface px-5 py-7 text-center transition-colors hover:bg-surface-muted has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-offset-2 has-[:focus-visible]:outline-focus", disabled && "cursor-not-allowed opacity-50")}><input id={id} type="file" accept={accept} multiple={multiple} disabled={disabled} onChange={handleChange} className="sr-only" /><span aria-hidden="true" className="material-symbols-rounded text-2xl text-foreground-secondary">upload_file</span><span className="mt-2 text-xs font-medium">{label}</span>{helperText && <span className="mt-1 text-[11px] text-foreground-secondary">{helperText}</span>}</label></div>;
}

export function ToggleGroup({ label, options, value, defaultValue = "", onChange, disabled }: { label: string; options: Option[]; value?: string; defaultValue?: string; onChange?: (value: string) => void; disabled?: boolean }) {
  const id = useId();
  const [internalValue, setInternalValue] = useState(defaultValue);
  const selectedValue = value ?? internalValue;
  return <fieldset disabled={disabled} className="space-y-2"><legend className="text-xs font-medium text-foreground">{label}</legend><div id={id} role="group" aria-label={label} className="inline-flex flex-wrap rounded-lg border border-border bg-surface-muted p-1">{options.map((option) => <button key={option.value} type="button" disabled={option.disabled} aria-pressed={selectedValue === option.value} onClick={() => { if (value === undefined) setInternalValue(option.value); onChange?.(option.value); }} className={cn("min-h-8 rounded-md px-3 text-xs font-medium transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus disabled:cursor-not-allowed disabled:opacity-40", selectedValue === option.value ? "bg-surface text-foreground shadow-sm" : "text-foreground-secondary hover:text-foreground")}>{option.label}</button>)}</div></fieldset>;
}
