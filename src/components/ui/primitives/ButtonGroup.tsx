import type { ComponentPropsWithRef } from "react";
import { cn } from "../../../lib/cn";

export type ButtonGroupProps = ComponentPropsWithRef<"div"> & { orientation?: "horizontal" | "vertical" };
export function ButtonGroup({ orientation = "horizontal", className, ...props }: ButtonGroupProps) {
 return <div role="group" className={cn("inline-flex gap-1", orientation === "vertical" && "flex-col", className)} {...props} />;
}
