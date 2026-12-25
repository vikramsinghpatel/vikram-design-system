import type { ButtonHTMLAttributes, ReactNode } from "react";
import { cn } from "../../../lib/cn";

export type FloatingActionButtonProps = Omit<ButtonHTMLAttributes<HTMLButtonElement>, "children"> & {
  label: string;
  children: ReactNode;
  size?: "small" | "medium" | "large";
  variant?: "primary" | "secondary" | "tertiary" | "surface";
  extended?: boolean;
};

const sizeStyles = {
  small: "h-10 min-w-10 rounded-[var(--vds-m3-shape-medium)] px-3",
  medium: "h-14 min-w-14 rounded-[var(--vds-m3-shape-large)] px-4",
  large: "h-24 min-w-24 rounded-[var(--vds-m3-shape-extra-large)] px-7",
};
const colorStyles = {
  primary: "bg-[var(--vds-m3-color-primary-container)] text-[var(--vds-m3-color-on-primary-container)]",
  secondary: "bg-[var(--vds-m3-color-secondary-container)] text-[var(--vds-m3-color-on-secondary-container)]",
  tertiary: "bg-[var(--vds-m3-color-tertiary-container)] text-[var(--vds-m3-color-on-tertiary-container)]",
  surface: "bg-[var(--vds-m3-color-surface-container-high)] text-[var(--vds-m3-color-primary)]",
};

export function FloatingActionButton({ label, children, size = "medium", variant = "primary", extended = false, className, ...props }: FloatingActionButtonProps) {
  return <button type="button" aria-label={extended ? undefined : label} className={cn(
    "relative isolate inline-flex shrink-0 items-center justify-center gap-3 font-medium shadow-[var(--vds-m3-elevation-shadow-level3)] transition-[box-shadow,transform,background-color] hover:shadow-[var(--vds-m3-elevation-shadow-level4)] active:scale-[0.98] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--vds-m3-color-primary)] disabled:pointer-events-none disabled:opacity-45 motion-reduce:transition-none",
    sizeStyles[size], colorStyles[variant], extended && "w-auto rounded-full px-5", className,
  )} {...props}>
    <span aria-hidden="true" className="inline-flex shrink-0 items-center justify-center">{children}</span>
    {extended && <span className="text-sm">{label}</span>}
  </button>;
}
