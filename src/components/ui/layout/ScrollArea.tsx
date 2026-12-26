import type { ComponentPropsWithRef } from "react";
import { cn } from "../../../lib/cn";

export type ScrollAreaProps = ComponentPropsWithRef<"div"> & { orientation?: "vertical" | "horizontal" | "both" };
export function ScrollArea({ orientation = "vertical", className, ...props }: ScrollAreaProps) {
 return <div tabIndex={0} className={cn("min-h-0 min-w-0 focus-visible:outline-2 focus-visible:outline-[var(--vds-m3-color-primary)]", orientation === "vertical" ? "overflow-y-auto" : orientation === "horizontal" ? "overflow-x-auto" : "overflow-auto", className)} {...props} />;
}
