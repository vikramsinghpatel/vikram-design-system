import { cn } from "../../../lib/cn";

export type SeparatorProps = { orientation?: "horizontal" | "vertical"; className?: string; decorative?: boolean };

export function Separator({ orientation = "horizontal", className, decorative = true }: SeparatorProps) {
  const classes = cn(
    "shrink-0 border-0 bg-[var(--vds-m3-color-outline-variant)]",
    orientation === "horizontal" ? "h-px w-full" : "h-full w-px self-stretch",
    className,
  );
  if (decorative) return <div aria-hidden="true" className={classes} />;
  return orientation === "horizontal"
    ? <hr role="separator" className={classes} />
    : <div role="separator" aria-orientation="vertical" className={classes} />;
}
