import { useId, useState, type ComponentPropsWithRef, type ReactNode } from "react";
import { cn } from "../../../lib/cn";
import { Input } from "./FormControls";
import { DatePicker } from "./AdvancedControls";
import { TimePicker } from "./TimePicker";
type Field = { label: string; helperText?: string; error?: string; disabled?: boolean; required?: boolean };
export type FormFieldProps = { label: string; htmlFor: string; helperText?: string; error?: string; children: ReactNode };
export function FormField({label, htmlFor, helperText, error, children}: FormFieldProps) {
 return <div className="space-y-1.5"><label htmlFor={htmlFor} className="block text-sm font-medium">{label}</label>{children}{(error || helperText) && <p id={htmlFor+"-hint"} className={cn("text-xs",error && "text-[var(--vds-m3-color-error)]")}>{error || helperText}</p>}</div>;
}
export type NumberInputProps = Omit<ComponentPropsWithRef<"input">,"type"|"value"|"defaultValue"|"onChange"> & Field & {value?: number | ""; defaultValue?: number | ""; onChange?: (value: number | "") => void};
export function NumberInput({value,defaultValue="",onChange,...props}: NumberInputProps) {
 const [internal,setInternal]=useState<number|"">(defaultValue);
 return <Input {...props} type="number" value={value ?? internal} onChange={e=>{const n=e.currentTarget.value===""?"":e.currentTarget.valueAsNumber;if(value===undefined)setInternal(n);onChange?.(n);}} />;
}
export type PinInputProps = Field & {length?:number; value?:string; defaultValue?:string; onChange?:(value:string)=>void; name?:string};
export function PinInput({label,length=6,value,defaultValue="",onChange,disabled,required,name,helperText,error}: PinInputProps) {
 const id=useId(); const [internal,setInternal]=useState(defaultValue); const count=Math.max(1,Math.min(12,Math.floor(length)||6));
 const current=(value??internal).replace(/\D/g,"").slice(0,count);
 const update=(next:string)=>{if(value===undefined)setInternal(next);onChange?.(next);};
 return <fieldset disabled={disabled} aria-describedby={helperText||error?id+"-hint":undefined} className="space-y-2"><legend className="text-sm font-medium">{label}{required?" *":""}</legend>
 <div className="relative inline-flex max-w-full gap-2 focus-within:outline-2 focus-within:outline-offset-2 focus-within:outline-[var(--vds-m3-color-primary)]"><div aria-hidden="true" className="flex gap-2">{Array.from({length:count},(_,i)=><span key={i} className="flex h-11 w-9 items-center justify-center rounded-md border border-[var(--vds-m3-color-outline)] bg-[var(--vds-m3-color-surface)] text-lg">{current[i]||"·"}</span>)}</div><input id={id} aria-label={label} aria-invalid={!!error} type="text" inputMode="numeric" autoComplete="one-time-code" required={required} name={name} maxLength={count} value={current} onChange={e=>update(e.currentTarget.value.replace(/\D/g,"").slice(0,count))} className="absolute inset-0 h-full w-full cursor-text opacity-0" /></div>
 {(helperText||error)&&<p id={id+"-hint"} className={cn("text-xs",error&&"text-[var(--vds-m3-color-error)]")}>{error||helperText}</p>}</fieldset>;
}
export type RangeSliderProps = Field & {min?:number;max?:number;step?:number;value?:[number,number];defaultValue?:[number,number];onChange?:(value:[number,number])=>void};
export function RangeSlider({label,min=0,max=100,step=1,value,defaultValue,onChange,disabled,helperText,error}:RangeSliderProps) {
 const id=useId();const [internal,setInternal]=useState<[number,number]>(defaultValue??[min,max]);const range=value??internal;
 const update=(next:[number,number])=>{if(value===undefined)setInternal(next);onChange?.(next);};
 return <fieldset disabled={disabled} aria-describedby={helperText||error?id:undefined} className="space-y-2"><legend className="text-sm font-medium">{label}</legend>
 {(["Minimum","Maximum"] as const).map((name,i)=><label key={name} className="flex items-center gap-3 text-sm"><span>{name}</span><input type="range" min={min} max={max} step={step} value={range[i]} aria-label={label+" "+name} className="flex-1 accent-[var(--vds-m3-color-primary)]" onChange={e=>{const n=e.currentTarget.valueAsNumber;update(i===0?[Math.min(n,range[1]),range[1]]:[range[0],Math.max(n,range[0])]);}}/><output>{range[i]}</output></label>)}
 {(helperText||error)&&<p id={id} className="text-xs">{error||helperText}</p>}</fieldset>;
}
export type RatingProps = Field & {max?:number;value?:number;defaultValue?:number;onChange?:(value:number)=>void;readOnly?:boolean};
export function Rating({label,max=5,value,defaultValue=0,onChange,readOnly,disabled}:RatingProps) {
 const [internal,setInternal]=useState(defaultValue);const current=value??internal;const count=Math.max(1,Math.min(10,Math.floor(max)||5));const name=useId();
 return <fieldset disabled={disabled} className="space-y-1"><legend className="text-sm font-medium">{label}</legend><div className="flex gap-1">{Array.from({length:count},(_,i)=>readOnly?<span key={i} aria-hidden="true" className={i<current?"text-[var(--vds-m3-color-primary)]":"text-[var(--vds-m3-color-outline)]"}>★</span>:<label key={i} className="cursor-pointer"><input className="peer sr-only" type="radio" name={name} value={i+1} checked={current===i+1} onChange={()=>{if(value===undefined)setInternal(i+1);onChange?.(i+1);}}/><span aria-hidden="true" className={cn("rounded text-xl peer-focus-visible:outline-2 peer-focus-visible:outline-[var(--vds-m3-color-primary)]",i<current?"text-[var(--vds-m3-color-primary)]":"text-[var(--vds-m3-color-outline)]")}>★</span><span className="sr-only">{i+1} of {count}</span></label>)}</div>{readOnly&&<span className="sr-only">{current} of {count}</span>}</fieldset>;
}
export type ColorPickerProps = Field & {value?:string;defaultValue?:string;onChange?:(value:string)=>void};
export function ColorPicker({label,value,defaultValue="#000000",onChange,disabled}:ColorPickerProps) {
 const [internal,setInternal]=useState(defaultValue);const [draft,setDraft]=useState<string|null>(null);const current=value??internal;
 const update=(next:string)=>{setDraft(next);if(/^#[0-9a-f]{6}$/i.test(next)){if(value===undefined)setInternal(next);onChange?.(next);}};
 return <div className="flex items-end gap-2"><label className="flex flex-col gap-1 text-sm">{label}<input type="color" disabled={disabled} value={/^#[0-9a-f]{6}$/i.test(current)?current:"#000000"} onChange={e=>update(e.currentTarget.value)} className="h-10 w-12 rounded border"/></label><Input label={label+" hex"} disabled={disabled} value={draft??current} onChange={e=>update(e.currentTarget.value)}/></div>;
}
export type DateTimePickerProps = Field & {value?:string;defaultValue?:string;onChange?:(value:string)=>void;min?:string;max?:string};
export function DateTimePicker({label,value,defaultValue="",onChange,disabled,required,helperText,error,min,max}:DateTimePickerProps) {
 const [parts,setParts]=useState(()=>{const [date="",time=""]=(value??defaultValue).split("T");return {date,time};});
 const [last,setLast]=useState(value);if(value!==last){setLast(value);const [date="",time=""]=(value??"").split("T");setParts({date,time});}
 const update=(date:string,time:string)=>{setParts({date,time});onChange?.(date&&time?date+"T"+time:"");};
 return <fieldset disabled={disabled} className="space-y-2"><legend className="text-sm font-medium">{label}</legend><div className="grid gap-3 sm:grid-cols-2"><DatePicker label="Date" value={parts.date} min={min?.split("T")[0]} max={max?.split("T")[0]} required={required} disabled={disabled} onChange={d=>update(d,parts.time)}/><TimePicker label="Time" value={parts.time} required={required} disabled={disabled} onChange={t=>update(parts.date,t)}/></div>{(helperText||error)&&<p className="text-xs">{error||helperText}</p>}</fieldset>;
}

export type CheckboxGroupProps = Field & { options: {label:string;value:string;disabled?:boolean}[]; value?:string[]; defaultValue?:string[]; onChange?:(value:string[])=>void; name?:string };
export function CheckboxGroup({label,options,value,defaultValue=[],onChange,disabled,name,helperText,error}:CheckboxGroupProps) {
 const [internal,setInternal]=useState(defaultValue);const selected=value??internal;const id=useId();
 const update=(next:string[])=>{if(value===undefined)setInternal(next);onChange?.(next);};
 const available=options.filter(o=>!o.disabled).map(o=>o.value);const all=available.length>0&&available.every(v=>selected.includes(v));
 return <fieldset disabled={disabled} aria-describedby={helperText||error?id:undefined} className="space-y-2"><legend className="text-sm font-medium">{label}</legend>
 <label className="flex items-center gap-2 text-sm"><input type="checkbox" checked={all} disabled={!available.length} ref={el=>{if(el)el.indeterminate=!all&&available.some(v=>selected.includes(v));}} onChange={()=>update(all?selected.filter(v=>!available.includes(v)):[...new Set([...selected,...available])])} className="accent-[var(--vds-m3-color-primary)]"/>Select all</label>
 {options.map(o=><label key={o.value} className="flex items-center gap-2 text-sm"><input type="checkbox" name={name} value={o.value} disabled={o.disabled} checked={selected.includes(o.value)} onChange={e=>update(e.currentTarget.checked?[...selected,o.value]:selected.filter(v=>v!==o.value))} className="accent-[var(--vds-m3-color-primary)]"/>{o.label}</label>)}
 {(helperText||error)&&<p id={id} className="text-xs">{error||helperText}</p>}</fieldset>;
}
