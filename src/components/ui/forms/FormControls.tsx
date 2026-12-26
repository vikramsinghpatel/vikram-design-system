import { useEffect, useId, useLayoutEffect, useMemo, useRef, useState, type ComponentPropsWithRef, type ButtonHTMLAttributes, type KeyboardEvent, type CSSProperties } from "react";
import { createPortal } from "react-dom";
import { Check, ChevronDown, Eye, EyeOff, X } from "lucide-react";
import { cn } from "../../../lib/cn";
import { scrollWithinContainer } from "../../../lib/scrollWithinContainer";

const joinIds = (...ids: (string | undefined)[]) => ids.filter(Boolean).join(" ") || undefined;

export type FieldBase = { label: string; helperText?: string; error?: string; className?: string };
const controlClass = "w-full rounded-[var(--vds-m3-shape-medium)] border border-[var(--vds-m3-color-outline-variant)] bg-[var(--vds-m3-color-surface)] px-3 text-sm text-[var(--vds-m3-color-on-surface)] placeholder:text-[var(--vds-m3-color-on-surface-variant)] outline-none transition-colors focus-visible:border-[var(--vds-m3-color-primary)] focus-visible:ring-2 focus-visible:ring-[color-mix(in_srgb,var(--vds-m3-color-primary)_20%,transparent)] disabled:cursor-not-allowed disabled:bg-[var(--vds-m3-color-surface-container)] disabled:opacity-60 aria-[invalid=true]:border-[var(--vds-m3-color-error)]";

export type InputProps = ComponentPropsWithRef<"input"> & FieldBase;
export function Input({ label, helperText, error, id, className, "aria-describedby": describedBy, "aria-invalid": invalid, ...props }: InputProps) {
  const generatedId = useId(); const fieldId = id ?? generatedId; const hintId = `${fieldId}-hint`;
  const [visible, setVisible] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);
  const type = props.type ?? "text";
  const [searchValue, setSearchValue] = useState(String(props.defaultValue ?? ""));
  const search = type === "search";
  const hasSearch = search && String(props.value ?? searchValue).length > 0;
  return <div className="space-y-1.5"><label htmlFor={fieldId} className="block text-sm font-medium text-[var(--vds-m3-color-on-surface)]">{label}</label><div className="relative"><input {...props} ref={inputRef} onChange={e => { setSearchValue(e.currentTarget.value); props.onChange?.(e); }} id={fieldId} type={type === "password" && visible ? "text" : type} aria-invalid={error ? true : invalid} aria-describedby={joinIds(describedBy, helperText || error ? hintId : undefined)} className={cn(controlClass, "h-10", (type === "password" || search) && "pr-11", className)} />{type === "password" && <button type="button" disabled={props.disabled} aria-label={visible ? "Hide password" : "Show password"} aria-pressed={visible} onClick={() => setVisible(!visible)} className="absolute inset-y-0 right-1 my-auto flex size-8 items-center justify-center rounded focus-visible:outline-2">{visible ? <EyeOff size={16} /> : <Eye size={16} />}</button>}{hasSearch && <button type="button" disabled={props.disabled} aria-label="Clear search" onClick={() => { const el = inputRef.current; if (!el) return; const setter = Object.getOwnPropertyDescriptor(HTMLInputElement.prototype, "value")?.set; setter?.call(el, ""); el.dispatchEvent(new Event("input", { bubbles: true })); setSearchValue(""); el.focus(); }} className="absolute inset-y-0 right-1 my-auto flex size-8 items-center justify-center rounded focus-visible:outline-2"><X size={16} /></button>}</div>{(helperText || error) && <p id={hintId} className={cn("text-xs", error ? "text-[var(--vds-m3-color-error)]" : "text-[var(--vds-m3-color-on-surface-variant)]")}>{error ?? helperText}</p>}</div>;
}

export type TextareaProps = ComponentPropsWithRef<"textarea"> & FieldBase & { autoResize?: boolean };
export function Textarea({ label, helperText, error, id, className, autoResize = false, rows = 3, "aria-describedby": describedBy, "aria-invalid": invalid, ...props }: TextareaProps) {
  const generatedId = useId(); const fieldId = id ?? generatedId; const hintId = `${fieldId}-hint`;
  return <div className="space-y-1.5"><label htmlFor={fieldId} className="block text-sm font-medium text-[var(--vds-m3-color-on-surface)]">{label}</label><textarea id={fieldId} rows={rows} style={autoResize ? { fieldSizing: "content" } : undefined} aria-invalid={error ? true : invalid} aria-describedby={joinIds(describedBy, helperText || error ? hintId : undefined)} className={cn(controlClass, "min-h-24 py-2.5 leading-5", className)} {...props} />{(helperText || error) && <p id={hintId} className={cn("text-xs", error ? "text-[var(--vds-m3-color-error)]" : "text-[var(--vds-m3-color-on-surface-variant)]")}>{error ?? helperText}</p>}</div>;
}

export type SelectOption = { label: string; value: string; disabled?: boolean };
export type SelectProps = {
  label: string;
  options: SelectOption[];
  value?: string;
  defaultValue?: string;
  onChange?: (event: { target: { value: string }; currentTarget: { value: string } }) => void;
  name?: string;
  id?: string;
  className?: string;
  helperText?: string;
  error?: string;
  placeholder?: string;
  disabled?: boolean;
  required?: boolean;
  hideLabel?: boolean;
  "aria-label"?: string;
};

export function Select({
  label, options, value, defaultValue, onChange, name, id, className,
  helperText, error, placeholder = "Select an option", disabled, required,
  hideLabel, "aria-label": ariaLabel,
}: SelectProps) {
  const generatedId = useId();
  const fieldId = id ?? generatedId;
  const listboxId = `${fieldId}-listbox`;
  const hintId = `${fieldId}-hint`;
  const triggerRef = useRef<HTMLButtonElement>(null);
  const rootRef = useRef<HTMLDivElement>(null);
  const listboxRef = useRef<HTMLDivElement>(null);
  const [popupStyle, setPopupStyle] = useState<CSSProperties>({});
  const initialValue = useRef(defaultValue ?? "");
  const [uncontrolledValue, setUncontrolledValue] = useState(initialValue.current);
  const [open, setOpen] = useState(false);
  const [activeIndex, setActiveIndex] = useState(0);
  const typeaheadRef = useRef({ text: "", time: 0 });
  const pendingIndexRef = useRef<number | null>(null);
  const [nativeInvalid, setNativeInvalid] = useState(false);
  const selectedValue = value !== undefined ? value : uncontrolledValue;
  const selectedOption = options.find((option) => option.value === selectedValue);
  const enabledOptions = useMemo(() => options.map((option, index) => ({ option, index })).filter(({ option }) => !option.disabled), [options]);

  useEffect(() => {
    const reset = (event: Event) => {
      if (event.target !== triggerRef.current?.form) return;
      // Wait until other reset listeners have had a chance to cancel the reset.
      queueMicrotask(() => {
        if (event.defaultPrevented) return;
        if (value === undefined) setUncontrolledValue(initialValue.current);
        setNativeInvalid(false);
        setOpen(false);
      });
    };
    document.addEventListener("reset", reset, true);
    return () => document.removeEventListener("reset", reset, true);
  }, [value]);

  useEffect(() => {
    if (!open) return;
    const onPointerDown = (event: PointerEvent) => {
      const target = event.target as Node;
      if (rootRef.current?.contains(target) || listboxRef.current?.contains(target)) return;
      setOpen(false);
    };
    const onFocusIn = (event: FocusEvent) => {
      const target = event.target as Node;
      if (rootRef.current?.contains(target) || listboxRef.current?.contains(target)) return;
      setOpen(false);
    };
    document.addEventListener("pointerdown", onPointerDown);
    document.addEventListener("focusin", onFocusIn);
    return () => {
      document.removeEventListener("pointerdown", onPointerDown);
      document.removeEventListener("focusin", onFocusIn);
    };
  }, [open]);

  useLayoutEffect(() => {
    if (!open || !triggerRef.current) return;
    const updatePosition = () => {
      const rect = triggerRef.current?.getBoundingClientRect();
      if (!rect) return;
      const availableBelow = window.innerHeight - rect.bottom - 12;
      const availableAbove = rect.top - 12;
      const placeAbove = availableBelow < 180 && availableAbove > availableBelow;
      const maxHeight = Math.max(120, Math.min(256, placeAbove ? availableAbove : availableBelow));
      setPopupStyle({ position: "fixed", left: rect.left, width: rect.width, top: placeAbove ? undefined : rect.bottom + 4, bottom: placeAbove ? window.innerHeight - rect.top + 4 : undefined, maxHeight, zIndex: 1000 });
    };
    updatePosition();
    window.addEventListener("resize", updatePosition);
    window.addEventListener("scroll", updatePosition, true);
    return () => { window.removeEventListener("resize", updatePosition); window.removeEventListener("scroll", updatePosition, true); };
  }, [open]);

  useEffect(() => {
    if (open) {
      const selectedIndex = enabledOptions.findIndex(({ option }) => option.value === selectedValue);
      setActiveIndex(pendingIndexRef.current ?? (selectedIndex >= 0 ? selectedIndex : enabledOptions.length > 0 ? 0 : -1));
      pendingIndexRef.current = null;
    } else {
      typeaheadRef.current = { text: "", time: 0 };
    }
  }, [open, enabledOptions, selectedValue]);

  useEffect(() => {
    const active = enabledOptions[activeIndex];
    if (open && active) scrollWithinContainer(listboxRef.current, document.getElementById(`${listboxId}-option-${active.index}`));
  }, [open, activeIndex, enabledOptions, listboxId]);

  const choose = (option: SelectOption) => {
    if (option.disabled) return;
    if (value === undefined) setUncontrolledValue(option.value);
    onChange?.({ target: { value: option.value }, currentTarget: { value: option.value } });
    setNativeInvalid(false);
    setOpen(false);
    triggerRef.current?.focus({ preventScroll: true });
  };

  const onKeyDown = (event: KeyboardEvent<HTMLButtonElement>) => {
    if (disabled) return;
    if (event.key === "ArrowDown" || event.key === "ArrowUp") {
      event.preventDefault();
      if (!open) {
        setOpen(true);
        return;
      }
      const direction = event.key === "ArrowDown" ? 1 : -1;
      if (enabledOptions.length > 0) setActiveIndex((index) => (index + direction + enabledOptions.length) % enabledOptions.length);
      return;
    }
    if (event.key === "Home" || event.key === "End") {
      if (!open) return;
      event.preventDefault();
      if (enabledOptions.length > 0) setActiveIndex(event.key === "Home" ? 0 : enabledOptions.length - 1);
      return;
    }
    if (event.key === "Enter" || event.key === " ") {
      event.preventDefault();
      if (!open) setOpen(true);
      else if (enabledOptions[activeIndex]) choose(enabledOptions[activeIndex].option);
      return;
    }
    if (event.key === "Escape" && open) {
      event.preventDefault();
      setOpen(false);
      return;
    }
    if (event.key.length === 1 && !event.ctrlKey && !event.metaKey && !event.altKey) {
      const now = Date.now();
      const previous = now - typeaheadRef.current.time < 700 ? typeaheadRef.current.text : "";
      const next = (previous + event.key).toLowerCase();
      typeaheadRef.current = { text: next, time: now };
      const match = enabledOptions.findIndex(({ option }) => option.label.toLowerCase().startsWith(next));
      if (match >= 0) {
        if (!open) { pendingIndexRef.current = match; setOpen(true); }
        setActiveIndex(match);
      }
    }
  };

  return <div ref={rootRef} className={cn("relative min-w-0", !hideLabel && "space-y-1.5")}>
    <label htmlFor={fieldId} className={hideLabel ? "sr-only" : "block text-sm font-medium text-[var(--vds-m3-color-on-surface)]"}>{label}</label>
    <button
      ref={triggerRef}
      id={fieldId}
      type="button"
      role="combobox"
      aria-label={ariaLabel ?? label}
      aria-haspopup="listbox"
      aria-expanded={open}
      aria-required={required || undefined}
      aria-controls={listboxId}
      aria-activedescendant={open && enabledOptions[activeIndex] ? `${listboxId}-option-${enabledOptions[activeIndex].index}` : undefined}
      aria-invalid={!!error || nativeInvalid || undefined}
      aria-describedby={helperText || error ? hintId : undefined}
      disabled={disabled}
      onClick={() => setOpen((current) => !current)}
      onKeyDown={onKeyDown}
      className={cn(controlClass, "flex h-10 items-center justify-between gap-3 text-left", className)}
    >
      <span className={cn("min-w-0 truncate", !selectedOption && "text-[var(--vds-m3-color-on-surface-variant)]")}>{selectedOption?.label ?? placeholder}</span>
      <ChevronDown aria-hidden="true" size={16} className={cn("shrink-0 text-[var(--vds-m3-color-on-surface-variant)] transition-transform", open && "rotate-180")} />
    </button>
    {name && <input type="hidden" name={name} value={selectedValue} disabled={disabled} />}
    {required && !disabled && <input type="text" className="sr-only" tabIndex={-1} aria-label={`${label} is required`} required value={selectedValue} onChange={() => undefined} onInvalid={() => { setNativeInvalid(true); triggerRef.current?.focus({ preventScroll: true }); }} />}
    {open && createPortal(<div ref={listboxRef} id={listboxId} role="listbox" aria-label={label} style={popupStyle} className="overflow-y-auto rounded-lg border border-[var(--vds-m3-color-outline-variant)] bg-[var(--vds-m3-color-surface-container)] p-1.5 shadow-[var(--vds-m3-elevation-shadow-level2)]">
      {options.length === 0 && <p className="px-2.5 py-3 text-xs text-[var(--vds-m3-color-on-surface-variant)]">No options available</p>}
      {options.map((option, optionIndex) => {
        const index = enabledOptions.findIndex((item) => item.index === optionIndex);
        const active = index === activeIndex;
        const selected = option.value === selectedValue;
        return <div
          key={`${option.value}-${optionIndex}`}
          id={`${listboxId}-option-${optionIndex}`}
          role="option"
          aria-selected={selected}
          aria-disabled={option.disabled || undefined}
          onMouseEnter={() => !option.disabled && setActiveIndex(index)}
          onMouseDown={(event) => event.preventDefault()}
          onClick={() => choose(option)}
          className={cn("flex min-h-12 cursor-pointer items-center justify-between gap-3 rounded-[var(--vds-m3-shape-extra-small)] px-3 py-2 text-sm transition-colors", active && "bg-[color-mix(in_srgb,var(--vds-m3-color-on-surface)_8%,transparent)]", selected && "bg-[var(--vds-m3-color-surface-container-highest)] font-medium text-[var(--vds-m3-color-on-surface)]", !selected && "text-[var(--vds-m3-color-on-surface-variant)]", option.disabled && "pointer-events-none opacity-40")}
        >
          <span>{option.label}</span>
          {selected && <Check aria-hidden="true" size={16} className="text-[var(--vds-m3-color-primary)]" />}
        </div>;
      })}
    </div>, document.body)}
    {(helperText || error) && <p id={hintId} className={cn("text-xs", error ? "text-[var(--vds-m3-color-error)]" : "text-[var(--vds-m3-color-on-surface-variant)]")}>{error ?? helperText}</p>}
  </div>;
}

export type CheckboxProps = Omit<ComponentPropsWithRef<"input">, "type"> & { label: string; description?: string };
export function Checkbox({ label, description, className, id, "aria-describedby": describedBy, ...props }: CheckboxProps) {
  const generatedId = useId(); const fieldId = id ?? generatedId; const descriptionId = `${fieldId}-description`;
  return <label htmlFor={fieldId} className={cn("flex cursor-pointer items-start gap-2.5", props.disabled && "cursor-not-allowed opacity-60", className)}><input id={fieldId} type="checkbox" aria-describedby={joinIds(describedBy, description ? descriptionId : undefined)} className="mt-0.5 size-4 shrink-0 rounded border-[var(--vds-m3-color-outline-variant)] accent-[var(--vds-m3-color-primary)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--vds-m3-color-primary)]" {...props} /><span className="space-y-0.5"><span className="block text-sm font-medium text-[var(--vds-m3-color-on-surface)]">{label}</span>{description && <span id={descriptionId} className="block text-xs leading-5 text-[var(--vds-m3-color-on-surface-variant)]">{description}</span>}</span></label>;
}

export type RadioOption = { label: string; value: string; description?: string; disabled?: boolean };
export type RadioGroupProps = { label: string; name: string; options: RadioOption[]; value?: string; defaultValue?: string; onChange?: (value: string) => void; disabled?: boolean; orientation?: "vertical" | "horizontal"; variant?: "radio" | "card"; className?: string; required?: boolean; helperText?: string; error?: string };
export function RadioGroup({ label, name, options, value, defaultValue, onChange, disabled, orientation = "vertical", variant = "radio", className, required, helperText, error }: RadioGroupProps) {
  const id = useId();
  const hintId = `${id}-hint`;
  return <fieldset aria-describedby={helperText || error ? hintId : undefined} aria-invalid={error ? true : undefined} disabled={disabled} className={cn("space-y-2", className)}><legend className="mb-2 text-sm font-medium text-[var(--vds-m3-color-on-surface)]">{label}</legend><div className={cn("flex gap-3", orientation === "vertical" ? "flex-col" : "flex-row flex-wrap")}>{options.map((option)=><label key={option.value} className={cn("flex cursor-pointer items-start gap-2.5", variant === "card" && "rounded-lg border border-[var(--vds-m3-color-outline-variant)] p-3 has-checked:border-[var(--vds-m3-color-primary)] has-checked:bg-[var(--vds-m3-color-primary-container)]", (disabled || option.disabled) && "cursor-not-allowed opacity-60")}><input type="radio" name={name} required={required} value={option.value} checked={value === undefined ? undefined : value === option.value} defaultChecked={value === undefined && defaultValue === option.value} onChange={(event)=>onChange?.(event.currentTarget.value)} disabled={option.disabled} className="mt-0.5 size-4 accent-[var(--vds-m3-color-primary)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--vds-m3-color-primary)]" /><span><span className="block text-sm font-medium text-[var(--vds-m3-color-on-surface)]">{option.label}</span>{option.description && <span className="mt-0.5 block text-xs text-[var(--vds-m3-color-on-surface-variant)]">{option.description}</span>}</span></label>)}</div>{(helperText || error) && <p id={hintId} className={cn("text-xs", error ? "text-[var(--vds-m3-color-error)]" : "text-[var(--vds-m3-color-on-surface-variant)]")}>{error ?? helperText}</p>}</fieldset>;
}

export type SwitchProps = Omit<ButtonHTMLAttributes<HTMLButtonElement>, "onChange" | "type" | "children" | "onClick" | "role" | "disabled" | "className" | "id" | "aria-checked" | "aria-labelledby" | "aria-describedby"> & { checked: boolean; onChange: (checked: boolean) => void; label: string; description?: string; className?: string; disabled?: boolean; id?: string };
export function Switch({ checked, onChange, label, description, className, disabled, id, ...props }: SwitchProps) {
  const generatedId = useId();
  const controlId = id ?? `${generatedId}-switch`;
  const labelId = `${controlId}-label`;
  const descriptionId = `${controlId}-description`;
  return <div className={cn("flex items-center justify-between gap-4", className)}><div><label htmlFor={controlId} id={labelId} className="block text-sm font-medium text-[var(--vds-m3-color-on-surface)]">{label}</label>{description && <span id={descriptionId} className="mt-0.5 block text-xs text-[var(--vds-m3-color-on-surface-variant)]">{description}</span>}</div><button id={controlId} type="button" role="switch" aria-labelledby={labelId} aria-describedby={description ? descriptionId : undefined} aria-checked={checked} onClick={() => onChange(!checked)} disabled={disabled} className={cn("relative inline-flex h-6 w-11 shrink-0 items-center rounded-full transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--vds-m3-color-primary)] disabled:cursor-not-allowed disabled:opacity-50", checked ? "bg-[var(--vds-m3-color-primary)]" : "bg-[var(--vds-m3-color-surface-container-highest)]")} {...props}><span aria-hidden="true" className={cn("size-4 rounded-full bg-white shadow-sm transition-transform", checked ? "translate-x-6" : "translate-x-1")} /></button></div>;
}
