import { cn } from "../../../lib/cn";
export function Spinner({ size = "md", label = "Loading", className }: { size?: "sm" | "md" | "lg"; label?: string; className?: string }) {
  const sizes = { sm: "size-4 border-2", md: "size-5 border-2", lg: "size-7 border-[3px]" };
  return <span role="status" aria-label={label} className={cn("inline-block animate-spin rounded-full border-current border-r-transparent motion-reduce:animate-none", sizes[size], className)} />;
}
