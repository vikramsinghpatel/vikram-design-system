import { useEffect, useId, useRef, useState } from "react";
import { Clock3 } from "lucide-react";
import { cn } from "../../../lib/cn";

export type TimePickerProps = {
  label: string; value?: string; defaultValue?: string; onChange?: (value: string) => void;
  min?: string; max?: string; step?: number; helperText?: string; error?: string;
  name?: string; required?: boolean; disabled?: boolean; className?: string;
};
type Period = "AM" | "PM";
const toParts = (value: string) => {
  const [rawHour, rawMinute] = value.split(":").map(Number);
  const hour = Number.isFinite(rawHour) ? rawHour : 9;
  return { hour: hour % 12 || 12, minute: Number.isFinite(rawMinute) ? rawMinute : 0, period: (hour >= 12 ? "PM" : "AM") as Period };
};
const toValue = (hour: number, minute: number, period: Period) =>
  `${String((hour % 12) + (period === "PM" ? 12 : 0)).padStart(2, "0")}:${String(minute).padStart(2, "0")}`;

export function TimePicker({ label, value, defaultValue = "", onChange, min, max, step = 900, helperText, error, name, required, disabled, className }: TimePickerProps) {
  const id = useId();
  const rootRef = useRef<HTMLDivElement>(null);
  const triggerRef = useRef<HTMLButtonElement>(null);
  const hintId = `${id}-hint`;
  const [internalValue, setInternalValue] = useState(defaultValue);
  const selectedValue = value !== undefined ? value : internalValue;
  const [open, setOpen] = useState(false);
  const [draft, setDraft] = useState(selectedValue || "09:00");
  const parts = toParts(draft);
  const minuteStep = Math.max(1, Math.floor(step / 60));
  const hours = Array.from({ length: 12 }, (_, index) => index + 1);
  const minutes = Array.from({ length: Math.ceil(60 / minuteStep) }, (_, index) => index * minuteStep).filter((minute) => minute < 60);
  const isAllowed = (hour: number, minute: number, period: Period) => {
    const candidate = toValue(hour, minute, period);
    return (!min || candidate >= min) && (!max || candidate <= max) && (step <= 0 || (Number(candidate.slice(0, 2)) * 3600 + minute * 60) % step === 0);
  };
  const updateDraft = (hour: number, minute: number, period: Period) => {
    const available = minutes.filter((m) => isAllowed(hour, m, period));
    const nextMinute = available.includes(minute) ? minute : available[0];
    if (nextMinute !== undefined) setDraft(toValue(hour, nextMinute, period));
  };
  const initialDraft = () => {
    const preferred = selectedValue || min || "09:00";
    const p = toParts(preferred);
    if (isAllowed(p.hour, p.minute, p.period)) return preferred;
    for (const period of ["AM", "PM"] as const) {
      for (const hour of hours) {
        const minute = minutes.find((m) => isAllowed(hour, m, period));
        if (minute !== undefined) return toValue(hour, minute, period);
      }
    }
    return preferred;
  };

  useEffect(() => {
    if (!open) return;
    const onPointerDown = (event: PointerEvent) => { if (!rootRef.current?.contains(event.target as Node)) setOpen(false); };
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") { event.preventDefault(); setOpen(false); triggerRef.current?.focus({ preventScroll: true }); }
    };
    document.addEventListener("pointerdown", onPointerDown);
    document.addEventListener("keydown", onKeyDown);
    return () => { document.removeEventListener("pointerdown", onPointerDown); document.removeEventListener("keydown", onKeyDown); };
  }, [open]);

  useEffect(() => {
    const form = rootRef.current?.closest("form");
    if (!form) return;
    const reset = (event: Event) => queueMicrotask(() => {
      if (event.defaultPrevented || value !== undefined) return;
      setInternalValue(defaultValue); setDraft(defaultValue || "09:00"); setOpen(false);
    });
    form.addEventListener("reset", reset);
    return () => form.removeEventListener("reset", reset);
  }, [defaultValue, value]);

  const commit = () => {
    if (value === undefined) setInternalValue(draft);
    onChange?.(draft); setOpen(false); triggerRef.current?.focus({ preventScroll: true });
  };
  const displayValue = selectedValue ? (() => {
    const current = toParts(selectedValue);
    return `${current.hour}:${String(current.minute).padStart(2, "0")} ${current.period}`;
  })() : "Select time";

  return <div ref={rootRef} className={cn("relative min-w-0 space-y-1.5", className)}>
    <label htmlFor={id} className="block text-sm font-medium text-[var(--vds-m3-color-on-surface)]">{label}</label>
    <button ref={triggerRef} id={id} type="button" disabled={disabled} aria-haspopup="dialog" aria-expanded={open} aria-controls={`${id}-dialog`} aria-required={required || undefined} aria-invalid={!!error || undefined} aria-describedby={helperText || error ? hintId : undefined}
      onClick={() => { setDraft(initialDraft()); setOpen((current) => !current); }}
      className="flex h-12 w-full items-center justify-between gap-3 rounded-[var(--vds-m3-shape-medium)] border border-[var(--vds-m3-color-outline)] bg-[var(--vds-m3-color-surface)] px-3 text-left text-sm text-[var(--vds-m3-color-on-surface)] transition-colors hover:bg-[var(--vds-m3-color-surface-container-low)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--vds-m3-color-primary)] disabled:cursor-not-allowed disabled:opacity-50">
      <span className={cn("flex items-center gap-3", !selectedValue && "text-[var(--vds-m3-color-on-surface-variant)]")}><Clock3 aria-hidden="true" size={18} />{displayValue}</span>
      <span aria-hidden="true" className="text-xs text-[var(--vds-m3-color-on-surface-variant)]">{open ? "Close" : "Choose"}</span>
    </button>
    {name && <input type="hidden" name={name} value={selectedValue} disabled={disabled} />}
    {required && !disabled && <input type="time" tabIndex={-1} aria-hidden="true" className="pointer-events-none absolute size-px opacity-0" required value={selectedValue} onChange={() => undefined} onInvalid={() => triggerRef.current?.focus({ preventScroll: true })} />}
    {open && <section id={`${id}-dialog`} role="dialog" aria-label={`Choose ${label.toLowerCase()}`} className="absolute left-0 top-full z-50 mt-2 w-full min-w-[min(100%,19rem)] rounded-[var(--vds-m3-shape-large)] border border-[var(--vds-m3-color-outline-variant)] bg-[var(--vds-m3-color-surface-container-high)] p-4 shadow-[var(--vds-m3-elevation-shadow-level3)]">
      <div className="mb-3 flex items-center justify-between"><p className="text-xs font-medium text-[var(--vds-m3-color-on-surface-variant)]">Select a time</p><p className="text-lg font-semibold tabular-nums text-[var(--vds-m3-color-on-surface)]">{parts.hour}:{String(parts.minute).padStart(2, "0")} <span className="text-sm">{parts.period}</span></p></div>
      <div className="grid grid-cols-[1fr_1fr_auto] gap-2">
        <div><p className="mb-2 text-center text-xs font-medium text-[var(--vds-m3-color-on-surface-variant)]">Hour</p><div role="listbox" aria-label="Hour" className="max-h-48 space-y-1 overflow-y-auto rounded-xl bg-[var(--vds-m3-color-surface-container-low)] p-1">
          {hours.map((hour) => <button key={hour} type="button" role="option" aria-selected={parts.hour === hour} disabled={!minutes.some((minute) => isAllowed(hour, minute, parts.period))} onClick={() => updateDraft(hour, parts.minute, parts.period)} className={cn("flex h-9 w-full items-center justify-center rounded-lg text-sm tabular-nums disabled:opacity-30", parts.hour === hour ? "bg-[var(--vds-m3-color-primary)] font-semibold text-[var(--vds-m3-color-on-primary)]" : "text-[var(--vds-m3-color-on-surface)] hover:bg-[var(--vds-m3-color-surface-container-high)]")}>{hour}</button>)}
        </div></div>
        <div><p className="mb-2 text-center text-xs font-medium text-[var(--vds-m3-color-on-surface-variant)]">Minute</p><div role="listbox" aria-label="Minute" className="max-h-48 space-y-1 overflow-y-auto rounded-xl bg-[var(--vds-m3-color-surface-container-low)] p-1">
          {minutes.map((minute) => { const allowed = isAllowed(parts.hour, minute, parts.period); return <button key={minute} type="button" role="option" aria-selected={parts.minute === minute} disabled={!allowed} onClick={() => updateDraft(parts.hour, minute, parts.period)} className={cn("flex h-9 w-full items-center justify-center rounded-lg text-sm tabular-nums disabled:opacity-30", parts.minute === minute ? "bg-[var(--vds-m3-color-primary)] font-semibold text-[var(--vds-m3-color-on-primary)]" : "text-[var(--vds-m3-color-on-surface)] hover:bg-[var(--vds-m3-color-surface-container-high)]")}>{String(minute).padStart(2, "0")}</button>; })}
        </div></div>
        <div><p className="mb-2 text-center text-xs font-medium text-[var(--vds-m3-color-on-surface-variant)]">Period</p><div className="space-y-1 rounded-xl bg-[var(--vds-m3-color-surface-container-low)] p-1">
          {(["AM", "PM"] as const).map((period) => <button key={period} type="button" aria-pressed={parts.period === period} disabled={!minutes.some((minute) => isAllowed(parts.hour, minute, period))} onClick={() => updateDraft(parts.hour, parts.minute, period)} className={cn("flex h-9 w-12 items-center justify-center rounded-lg text-xs font-semibold disabled:opacity-30", parts.period === period ? "bg-[var(--vds-m3-color-primary)] text-[var(--vds-m3-color-on-primary)]" : "text-[var(--vds-m3-color-on-surface)] hover:bg-[var(--vds-m3-color-surface-container-high)]")}>{period}</button>)}
        </div></div>
      </div>
      <div className="mt-4 flex justify-end gap-2 border-t border-[var(--vds-m3-color-outline-variant)] pt-3">
        <button type="button" onClick={() => { setOpen(false); triggerRef.current?.focus({ preventScroll: true }); }} className="h-9 rounded-full px-4 text-sm font-medium text-[var(--vds-m3-color-primary)] hover:bg-[var(--vds-m3-color-surface-container-high)]">Cancel</button>
        <button type="button" disabled={!isAllowed(parts.hour, parts.minute, parts.period)} onClick={commit} className="h-9 rounded-full bg-[var(--vds-m3-color-primary)] px-4 text-sm font-medium text-[var(--vds-m3-color-on-primary)] hover:brightness-95 disabled:cursor-not-allowed disabled:opacity-45">Apply</button>
      </div>
    </section>}
    {(helperText || error) && <p id={hintId} className={cn("text-xs", error ? "text-[var(--vds-m3-color-error)]" : "text-[var(--vds-m3-color-on-surface-variant)]")}>{error ?? helperText}</p>}
  </div>;
}
