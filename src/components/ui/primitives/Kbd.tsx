import type { ComponentPropsWithRef } from "react";
import { cn } from "../../../lib/cn";

export function Kbd({ className, ...props }: ComponentPropsWithRef<"kbd">) {
 return <kbd className={cn("inline-flex min-w-5 items-center justify-center rounded border border-[var(--vds-m3-color-outline-variant)] bg-[var(--vds-m3-color-surface-container)] px-1.5 py-0.5 font-mono text-xs text-[var(--vds-m3-color-on-surface-variant)]", className)} {...props} />;
}
