import type { HTMLAttributes } from "react";
import { cn } from "../../../lib/cn";
export type StackProps = HTMLAttributes<HTMLDivElement> & { direction?: "row" | "column"; gap?: 0 | 1 | 2 | 3 | 4 | 5 | 6 | 8 | 10 | 12; align?: "start" | "center" | "end" | "stretch" | "baseline"; justify?: "start" | "center" | "end" | "between" };
const gaps = { 0:"gap-0",1:"gap-1",2:"gap-2",3:"gap-3",4:"gap-4",5:"gap-5",6:"gap-6",8:"gap-8",10:"gap-10",12:"gap-12" };
const aligns = { start:"items-start",center:"items-center",end:"items-end",stretch:"items-stretch",baseline:"items-baseline" };
const justifies = { start:"justify-start",center:"justify-center",end:"justify-end",between:"justify-between" };
export function Stack({ direction = "column", gap = 4, align = "stretch", justify = "start", className, ...props }: StackProps) {
  return <div className={cn("flex min-w-0", direction === "row" ? "flex-row" : "flex-col", gaps[gap], aligns[align], justifies[justify], className)} {...props} />;
}
