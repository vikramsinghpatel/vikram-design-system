import type { ComponentPropsWithRef } from "react";
import { cn } from "../../../lib/cn";

export type ButtonVariant = "primary" | "secondary" | "outline" | "ghost" | "destructive" | "link";
export type ButtonSize = "sm" | "md" | "lg";

type ButtonBaseProps = ComponentPropsWithRef<"button"> & {
  variant?: ButtonVariant;
  size?: ButtonSize;
};

export type ButtonProps = ButtonBaseProps & (
  | { iconOnly?: false }
  | { iconOnly: true; "aria-label": string }
);

const variants: Record<ButtonVariant, string> = {
  primary: "bg-[var(--vds-m3-color-primary)] text-[var(--vds-m3-color-on-primary)]",
  secondary: "bg-[var(--vds-m3-color-secondary-container)] text-[var(--vds-m3-color-on-secondary-container)]",
  outline: "border border-[var(--vds-m3-color-outline)] bg-[var(--vds-m3-color-surface)] text-[var(--vds-m3-color-on-surface)]",
  ghost: "text-[var(--vds-m3-color-on-surface)]",
  destructive: "bg-[var(--vds-m3-color-error)] text-[var(--vds-m3-color-on-error)]",
  link: "px-0 text-[var(--vds-m3-color-primary)] underline-offset-4 hover:underline",
};

const sizes: Record<ButtonSize, string> = {
  sm: "h-8 px-3 text-xs",
  md: "h-9 px-4 text-sm",
  lg: "h-11 px-5 text-sm",
};

export function Button({
  className,
  variant = "primary",
  size = "md",
  iconOnly = false,
  type = "button",
  ...props
}: ButtonProps) {
  return (
    <button
      className={cn(
        "relative isolate inline-flex items-center justify-center gap-2 overflow-hidden rounded-[var(--vds-m3-shape-full)] font-medium transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--vds-m3-color-primary)] disabled:pointer-events-none disabled:opacity-50 before:content-[''] before:pointer-events-none before:absolute before:inset-0 before:rounded-[inherit] before:bg-current before:opacity-0 before:transition-opacity hover:before:opacity-[var(--vds-m3-state-layer-hover)] focus-visible:before:opacity-[var(--vds-m3-state-layer-focus)] active:before:opacity-[var(--vds-m3-state-layer-pressed)]",
        variants[variant],
        iconOnly ? { sm: "size-8 p-0", md: "size-9 p-0", lg: "size-11 p-0" }[size] : sizes[size],
        className,
      )}
      type={type}
      {...props}
    />
  );
}
