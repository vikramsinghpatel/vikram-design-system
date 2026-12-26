import type { ComponentPropsWithRef } from "react";
import { cn } from "../../../lib/cn";

type Gap = "none" | "sm" | "md" | "lg";
const gaps: Record<Gap, string> = { none: "gap-0", sm: "gap-2", md: "gap-4", lg: "gap-6" };
export type StackProps = ComponentPropsWithRef<"div"> & { direction?: "row" | "column"; gap?: Gap; align?: "start" | "center" | "end" | "stretch" };
export function Stack({ direction = "column", gap = "md", align = "stretch", className, ...props }: StackProps) {
 const alignment = { start: "items-start", center: "items-center", end: "items-end", stretch: "items-stretch" };
 return <div className={cn("flex min-w-0", direction === "row" ? "flex-row" : "flex-col", gaps[gap], alignment[align], className)} {...props} />;
}
export type GridProps = ComponentPropsWithRef<"div"> & { columns?: 1 | 2 | 3 | 4; gap?: Gap };
export function Grid({ columns = 2, gap = "md", className, ...props }: GridProps) {
 const cols = { 1: "grid-cols-1", 2: "grid-cols-1 sm:grid-cols-2", 3: "grid-cols-1 sm:grid-cols-2 lg:grid-cols-3", 4: "grid-cols-1 sm:grid-cols-2 lg:grid-cols-4" };
 return <div className={cn("grid min-w-0", cols[columns], gaps[gap], className)} {...props} />;
}
