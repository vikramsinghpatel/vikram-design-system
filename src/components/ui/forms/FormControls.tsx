import { useId, type InputHTMLAttributes, type SelectHTMLAttributes, type TextareaHTMLAttributes, type ButtonHTMLAttributes } from "react";
import { cn } from "../../../lib/cn";

type FieldBase = { label: string; helperText?: string; error?: string; className?: string };
const controlClass = "w-full rounded-[var(--radius-control)] border border-border bg-surface px-3 text-sm text-foreground placeholder:text-foreground-tertiary outline-none transition-colors focus-visible:border-focus focus-visible:ring-2 focus-visible:ring-focus/20 disabled:cursor-not-allowed disabled:bg-surface-muted disabled:opacity-60 aria-[invalid=true]:border-danger";

export function Input({ label, helperText, error, id, className, ...props }: InputHTMLAttributes<HTMLInputElement> & FieldBase) {
  const generatedId = useId(); const fieldId = id ?? generatedId; const hintId = `${fieldId}-hint`;
  return <div className="space-y-1.5"><label htmlFor={fieldId} className="block text-xs font-medium text-foreground">{label}</label><input id={fieldId} aria-invalid={!!error || undefined} aria-describedby={helperText || error ? hintId : undefined} className={cn(controlClass, "h-10", className)} {...props} />{(helperText || error) && <p id={hintId} className={cn("text-xs", error ? "text-danger" : "text-foreground-secondary")}>{error ?? helperText}</p>}</div>;
}

export function Textarea({ label, helperText, error, id, className, rows = 3, ...props }: TextareaHTMLAttributes<HTMLTextAreaElement> & FieldBase) {
  const generatedId = useId(); const fieldId = id ?? generatedId; const hintId = `${fieldId}-hint`;
  return <div className="space-y-1.5"><label htmlFor={fieldId} className="block text-xs font-medium text-foreground">{label}</label><textarea id={fieldId} rows={rows} aria-invalid={!!error || undefined} aria-describedby={helperText || error ? hintId : undefined} className={cn(controlClass, "min-h-24 py-2.5 leading-5", className)} {...props} />{(helperText || error) && <p id={hintId} className={cn("text-xs", error ? "text-danger" : "text-foreground-secondary")}>{error ?? helperText}</p>}</div>;
}

type SelectProps = SelectHTMLAttributes<HTMLSelectElement> & FieldBase & { options: Array<{ label: string; value: string; disabled?: boolean }> };
export function Select({ label, helperText, error, id, className, options, ...props }: SelectProps) {
  const generatedId = useId(); const fieldId = id ?? generatedId; const hintId = `${fieldId}-hint`;
  return <div className="space-y-1.5"><label htmlFor={fieldId} className="block text-xs font-medium text-foreground">{label}</label><select id={fieldId} aria-invalid={!!error || undefined} aria-describedby={helperText || error ? hintId : undefined} className={cn(controlClass, "h-10", className)} {...props}>{options.map((option)=><option key={option.value} value={option.value} disabled={option.disabled}>{option.label}</option>)}</select>{(helperText || error) && <p id={hintId} className={cn("text-xs", error ? "text-danger" : "text-foreground-secondary")}>{error ?? helperText}</p>}</div>;
}

type CheckboxProps = Omit<InputHTMLAttributes<HTMLInputElement>, "type"> & { label: string; description?: string };
export function Checkbox({ label, description, className, id, ...props }: CheckboxProps) {
  const generatedId = useId(); const fieldId = id ?? generatedId;
  return <label htmlFor={fieldId} className={cn("flex cursor-pointer items-start gap-2.5", props.disabled && "cursor-not-allowed opacity-60", className)}><input id={fieldId} type="checkbox" className="mt-0.5 size-4 shrink-0 rounded border-border accent-primary focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus" {...props} /><span className="space-y-0.5"><span className="block text-xs font-medium text-foreground">{label}</span>{description && <span className="block text-xs leading-5 text-foreground-secondary">{description}</span>}</span></label>;
}

type RadioOption = { label: string; value: string; description?: string; disabled?: boolean };
type RadioGroupProps = { label: string; name: string; options: RadioOption[]; value?: string; defaultValue?: string; onChange?: (value: string) => void; disabled?: boolean; orientation?: "vertical" | "horizontal"; className?: string };
export function RadioGroup({ label, name, options, value, defaultValue, onChange, disabled, orientation = "vertical", className }: RadioGroupProps) {
  return <fieldset disabled={disabled} className={cn("space-y-2", className)}><legend className="mb-2 text-xs font-medium text-foreground">{label}</legend><div className={cn("flex gap-3", orientation === "vertical" ? "flex-col" : "flex-row flex-wrap")}>{options.map((option)=><label key={option.value} className={cn("flex cursor-pointer items-start gap-2.5", (disabled || option.disabled) && "cursor-not-allowed opacity-60")}><input type="radio" name={name} value={option.value} checked={value === undefined ? undefined : value === option.value} defaultChecked={value === undefined && defaultValue === option.value} onChange={(event)=>onChange?.(event.currentTarget.value)} disabled={option.disabled} className="mt-0.5 size-4 accent-primary focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus" /><span><span className="block text-xs font-medium text-foreground">{option.label}</span>{option.description && <span className="mt-0.5 block text-xs text-foreground-secondary">{option.description}</span>}</span></label>)}</div></fieldset>;
}

type SwitchProps = Omit<ButtonHTMLAttributes<HTMLButtonElement>, "onChange" | "type" | "children"> & { checked: boolean; onChange: (checked: boolean) => void; label: string; description?: string };
export function Switch({ checked, onChange, label, description, className, disabled, id, ...props }: SwitchProps) {
  const generatedId = useId();
  const controlId = id ?? `${generatedId}-switch`;
  const labelId = `${controlId}-label`;
  const descriptionId = `${controlId}-description`;
  return <div className={cn("flex items-center justify-between gap-4", className)}><div><label htmlFor={controlId} id={labelId} className="block text-xs font-medium text-foreground">{label}</label>{description && <span id={descriptionId} className="mt-0.5 block text-xs text-foreground-secondary">{description}</span>}</div><button id={controlId} type="button" role="switch" aria-labelledby={labelId} aria-describedby={description ? descriptionId : undefined} aria-checked={checked} onClick={() => onChange(!checked)} disabled={disabled} className={cn("relative inline-flex h-6 w-11 shrink-0 items-center rounded-full transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus disabled:cursor-not-allowed disabled:opacity-50", checked ? "bg-primary" : "bg-border-strong")} {...props}><span aria-hidden="true" className={cn("size-4 rounded-full bg-white shadow-sm transition-transform", checked ? "translate-x-6" : "translate-x-1")} /></button></div>;
}
