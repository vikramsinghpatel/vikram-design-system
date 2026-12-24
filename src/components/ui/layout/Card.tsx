import type { HTMLAttributes } from "react";
import { cn } from "../../../lib/cn";
export type CardProps = HTMLAttributes<HTMLDivElement> & { variant?: "default" | "subtle" | "elevated"; padding?: "sm" | "md" | "lg" };
export function Card({ variant = "default", padding = "md", className, ...props }: CardProps) {
  return <div className={cn("rounded-xl border border-border", variant === "default" && "bg-surface", variant === "subtle" && "bg-surface-muted", variant === "elevated" && "bg-surface shadow-[var(--elevation-raised)]", padding === "sm" && "p-3", padding === "md" && "p-4", padding === "lg" && "p-6", className)} {...props} />;
}
