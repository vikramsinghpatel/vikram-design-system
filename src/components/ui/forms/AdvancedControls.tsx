import { useId, useState, type ChangeEvent } from "react";
import { cn } from "../../../lib/cn";

type Option = { label: string; value: string; disabled?: boolean };

export function DatePicker({ label, value, defaultValue = "", onChange, min, max, helperText, disabled }: { label: string; value?: string; defaultValue?: string; onChange?: (value: string) => void; min?: string; max?: string; helperText?: string; disabled?: boolean }) {
  const id = useId();
  const [internalValue, setInternalValue] = useState(defaultValue);
  const selectedValue = value ?? internalValue;
  return <div className="space-y-1.5"><label htmlFor={id} className="block text-xs font-medium text-foreground">{label}</label><input id={id} type="date" value={selectedValue} min={min} max={max} disabled={disabled} onChange={(event) => { if (value === undefined) setInternalValue(event.currentTarget.value); onChange?.(event.currentTarget.value); }} className="h-10 w-full rounded-[var(--radius-control)] border border-border bg-surface px-3 text-sm text-foreground outline-none focus-visible:border-focus focus-visible:ring-2 focus-visible:ring-focus/20 disabled:opacity-50" />{helperText && <p className="text-xs text-foreground-secondary">{helperText}</p>}</div>;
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
