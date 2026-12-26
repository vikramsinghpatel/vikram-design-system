import type { HTMLAttributes } from "react";
import { cn } from "../../../lib/cn";
export type ButtonGroupProps = HTMLAttributes<HTMLDivElement> & { orientation?: "horizontal" | "vertical"; attached?: boolean };
export function ButtonGroup({ orientation = "horizontal", attached = false, className, ...props }: ButtonGroupProps) {
  return <div role="group" className={cn("inline-flex max-w-full", orientation === "horizontal" ? "flex-row items-center" : "flex-col items-stretch", attached && (orientation === "horizontal" ? "[&>*+*]:-ml-px [&>*:first-child]:rounded-r-none [&>*:not(:first-child):not(:last-child)]:rounded-none [&>*:last-child]:rounded-l-none" : "[&>*+*]:-mt-px [&>*:first-child]:rounded-b-none [&>*:not(:first-child):not(:last-child)]:rounded-none [&>*:last-child]:rounded-t-none"), !attached && "gap-2", className)} {...props} />;
}
