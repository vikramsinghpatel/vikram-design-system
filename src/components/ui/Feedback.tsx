import { cloneElement, isValidElement, useId, type HTMLAttributes, type ReactElement, type ReactNode } from "react";
import { cn } from "../../lib/cn";

type Tone = "neutral" | "success" | "warning" | "danger" | "info";
const badgeTones: Record<Tone,string> = { neutral:"bg-surface-muted text-foreground-secondary", success:"bg-success/10 text-success", warning:"bg-warning/10 text-warning", danger:"bg-danger/10 text-danger", info:"bg-focus/10 text-focus" };
export function Badge({ tone="neutral", className, children, ...props }: HTMLAttributes<HTMLSpanElement> & { tone?: Tone }) {
  return <span className={cn("inline-flex items-center rounded-full px-2.5 py-1 text-[11px] font-medium leading-none",badgeTones[tone],className)} {...props}>{children}</span>;
}

const alertTones: Record<Tone,string> = { neutral:"border-border bg-surface-muted text-foreground", success:"border-success/25 bg-success/5 text-success", warning:"border-warning/25 bg-warning/5 text-warning", danger:"border-danger/25 bg-danger/5 text-danger", info:"border-focus/25 bg-focus/5 text-focus" };
export function Alert({ tone="info", title, children, className, ...props }: HTMLAttributes<HTMLDivElement> & { tone?: Tone; title?: string; children: ReactNode }) {
  const role = tone === "danger" ? "alert" : "status";
  return <div role={role} className={cn("rounded-lg border p-3 text-xs leading-5",alertTones[tone],className)} {...props}>{title && <p className="mb-0.5 font-semibold">{title}</p>}<div>{children}</div></div>;
}

export function Tooltip({ content, children, className }: { content: string; children: ReactElement; className?: string }) {
  const id = useId();
  const existingDescription = isValidElement<{ "aria-describedby"?: string }>(children)
    ? children.props["aria-describedby"]
    : undefined;
  const trigger = cloneElement(children as ReactElement<{ "aria-describedby"?: string }>, {
    "aria-describedby": [existingDescription, id].filter(Boolean).join(" "),
  });
  return <span className={cn("group relative inline-flex", className)}>{trigger}<span id={id} role="tooltip" className="pointer-events-none absolute bottom-full left-1/2 z-50 mb-2 w-max max-w-52 -translate-x-1/2 rounded-md bg-foreground px-2.5 py-1.5 text-[11px] text-background opacity-0 shadow-lg transition-opacity group-hover:opacity-100 group-focus-within:opacity-100">{content}</span></span>;
}

export function Avatar({ name, src, size="md", className }: { name: string; src?: string; size?: "sm" | "md" | "lg"; className?: string }) {
  const sizeClass = { sm:"size-7 text-[10px]", md:"size-9 text-xs", lg:"size-12 text-sm" }[size];
  const initials = name.trim().split(/\s+/).slice(0, 2).map((part) => part[0]).join("").toUpperCase();
  return <span role="img" aria-label={name} className={cn("inline-flex shrink-0 items-center justify-center overflow-hidden rounded-full bg-surface-subtle font-semibold text-foreground-secondary",sizeClass,className)}>{src ? <img src={src} alt="" loading="lazy" decoding="async" className="size-full object-cover" /> : <span aria-hidden="true">{initials || "?"}</span>}</span>;
}
