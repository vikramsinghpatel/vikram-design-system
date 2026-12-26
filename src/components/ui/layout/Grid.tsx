import type { HTMLAttributes } from "react";
import { cn } from "../../../lib/cn";
export type GridProps = HTMLAttributes<HTMLDivElement> & { columns?: 1 | 2 | 3 | 4 | 5 | 6 | 12; gap?: 0 | 2 | 3 | 4 | 6 | 8; minColumnWidth?: string };
const cols = { 1:"grid-cols-1",2:"grid-cols-2",3:"grid-cols-3",4:"grid-cols-4",5:"grid-cols-5",6:"grid-cols-6",12:"grid-cols-12" };
const gaps = { 0:"gap-0",2:"gap-2",3:"gap-3",4:"gap-4",6:"gap-6",8:"gap-8" };
export function Grid({ columns = 2, gap = 4, minColumnWidth, className, style, ...props }: GridProps) {
  return <div className={cn("grid min-w-0", !minColumnWidth && cols[columns], gaps[gap], className)} style={{ ...(minColumnWidth ? { gridTemplateColumns: `repeat(auto-fit, minmax(min(100%, ${minColumnWidth}), 1fr))` } : {}), ...style }} {...props} />;
}
