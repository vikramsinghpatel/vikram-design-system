import type { HTMLAttributes, ElementType } from "react";
import { cn } from "../../../lib/cn";

export type TypographyVariant = "display" | "headline" | "title" | "body" | "label" | "code";
const styles: Record<TypographyVariant, string> = {
  display: "text-4xl font-normal tracking-tight sm:text-5xl",
  headline: "text-2xl font-semibold tracking-tight sm:text-3xl",
  title: "text-lg font-semibold tracking-tight",
  body: "text-sm leading-6",
  label: "text-xs font-medium tracking-wide",
  code: "font-mono text-[0.875em] rounded bg-[var(--vds-m3-color-surface-container)] px-1.5 py-0.5",
};
const defaults: Record<TypographyVariant, ElementType> = {
  display: "h1", headline: "h2", title: "h3", body: "p", label: "span", code: "code",
};
export type TypographyProps = HTMLAttributes<HTMLElement> & { variant?: TypographyVariant; as?: ElementType };
export function Typography({ variant = "body", as, className, ...props }: TypographyProps) {
  const Component = as ?? defaults[variant];
  return <Component className={cn(styles[variant], "text-[var(--vds-m3-color-on-surface)]", className)} {...props} />;
}
