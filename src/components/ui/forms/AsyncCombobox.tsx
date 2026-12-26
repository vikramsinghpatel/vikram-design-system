import { useEffect, useState } from "react";
import { Combobox, type ComboboxOption, type ComboboxProps } from "./Combobox";
export type AsyncComboboxProps = Omit<ComboboxProps, "options" | "onSearch"> & {
 loadOptions: (query: string, signal: AbortSignal) => Promise<ComboboxOption[]>;
 debounceMs?: number;
};
export function AsyncCombobox({loadOptions,debounceMs=250,...props}:AsyncComboboxProps) {
 const [query,setQuery]=useState("");const [options,setOptions]=useState<ComboboxOption[]>([]);const [failed,setFailed]=useState(false);
 useEffect(()=>{const controller=new AbortController();const timer=window.setTimeout(()=>{
  loadOptions(query,controller.signal).then(result=>{if(!controller.signal.aborted){setOptions(result);setFailed(false);}}).catch(()=>{if(!controller.signal.aborted){setOptions([]);setFailed(true);}});
 },Math.max(0,debounceMs));return ()=>{controller.abort();window.clearTimeout(timer);};},[query,loadOptions,debounceMs]);
 return <Combobox {...props} options={options} onSearch={setQuery} emptyMessage={failed?"Unable to load options":props.emptyMessage}/>;
}
