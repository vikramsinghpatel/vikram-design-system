import type { ComponentPropsWithRef } from "react";
import { cn } from "../../../lib/cn";

type TextProps = ComponentPropsWithRef<"span"> & { size?: "sm" | "md" | "lg"; tone?: "default" | "muted" };
export function Text({ size = "md", tone = "default", className, ...props }: TextProps) {
 return <span className={cn(size === "sm" ? "text-sm" : size === "lg" ? "text-lg" : "text-base", tone === "muted" && "text-[var(--vds-m3-color-on-surface-variant)]", className)} {...props} />;
}
export type HeadingProps = ComponentPropsWithRef<"h2"> & { level?: 1 | 2 | 3 | 4 | 5 | 6 };
export function Heading({ level = 2, className, ...props }: HeadingProps) {
 const Tag = `h${level}` as "h1" | "h2" | "h3" | "h4" | "h5" | "h6";
 const sizes = { 1: "text-4xl", 2: "text-3xl", 3: "text-2xl", 4: "text-xl", 5: "text-lg", 6: "text-base" };
 return <Tag className={cn("font-semibold tracking-tight text-[var(--vds-m3-color-on-surface)]", sizes[level], className)} {...props} />;
}
export function Code({ className, ...props }: ComponentPropsWithRef<"code">) {
 return <code className={cn("rounded bg-[var(--vds-m3-color-surface-container)] px-1.5 py-0.5 font-mono text-sm", className)} {...props} />;
}
export function Label({ className, ...props }: ComponentPropsWithRef<"label">) {
 return <label className={cn("text-sm font-medium text-[var(--vds-m3-color-on-surface)]", className)} {...props} />;
}
