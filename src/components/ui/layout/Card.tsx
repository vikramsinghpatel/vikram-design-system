import type { HTMLAttributes } from "react";
import { cn } from "../../../lib/cn";

export type CardProps = HTMLAttributes<HTMLDivElement> & {
  variant?: "default" | "subtle" | "elevated";
  padding?: "sm" | "md" | "lg";
};

export function Card({ variant = "default", padding = "md", className, ...props }: CardProps) {
  return (
    <div
      className={cn(
        "rounded-[var(--vds-m3-shape-large)] border",
        variant === "default" && "border-[var(--vds-m3-color-outline-variant)] bg-[var(--vds-m3-color-surface-container-low)]",
        variant === "subtle" && "border-transparent bg-[var(--vds-m3-color-surface-container)]",
        variant === "elevated" && "border-transparent bg-[var(--m3-surface-tint-level1)] shadow-[var(--vds-m3-elevation-shadow-level1)]",
        padding === "sm" && "p-3",
        padding === "md" && "p-4",
        padding === "lg" && "p-6",
        className,
      )}
      {...props}
    />
  );
}
