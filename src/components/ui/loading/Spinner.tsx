import { cn } from "../../../lib/cn";

export type SpinnerProps = { size?: "sm" | "md" | "lg"; label?: string; className?: string };

export function Spinner({ size = "md", label = "Loading", className }: SpinnerProps) {
  const sizes = { sm: "size-4 border-2", md: "size-5 border-2", lg: "size-7 border-[3px]" };

  return (
    <span
      role="status"
      aria-label={label}
      className={cn(
        "inline-block shrink-0 animate-spin rounded-full border-[var(--vds-m3-color-primary)] border-r-transparent motion-reduce:animate-none",
        sizes[size],
        className,
      )}
    />
  );
}
