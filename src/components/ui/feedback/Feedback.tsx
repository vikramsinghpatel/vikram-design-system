import { cloneElement, useId, useRef, useState, useEffect, type HTMLAttributes, type PointerEvent as ReactPointerEvent, type ReactElement, type ReactNode } from "react";
import { cn } from "../../../lib/cn";

export type FeedbackTone = "neutral" | "success" | "warning" | "danger" | "info";
type Tone = FeedbackTone;
export type BadgeProps = HTMLAttributes<HTMLSpanElement> & { tone?: Tone };
export type AlertProps = HTMLAttributes<HTMLDivElement> & { tone?: Tone; title?: string; children: ReactNode };
export type TooltipProps = { content: string; children: ReactElement<HTMLAttributes<HTMLElement>>; className?: string };
export type AvatarProps = { name: string; src?: string; size?: "sm" | "md" | "lg"; className?: string };
const badgeTones: Record<Tone, string> = {
  neutral: "bg-[var(--vds-m3-color-surface-container)] text-[var(--vds-m3-color-on-surface-variant)]",
  success: "bg-success/10 text-success",
  warning: "bg-warning/10 text-warning",
  danger: "bg-[color-mix(in_srgb,var(--vds-m3-color-error)_10%,transparent)] text-[var(--vds-m3-color-error)]",
  info: "bg-[var(--vds-m3-color-primary-container)] text-[var(--vds-m3-color-on-primary-container)]",
};

export function Badge({ tone = "neutral", className, children, ...props }: BadgeProps) {
  return <span className={cn("inline-flex items-center rounded-full px-2.5 py-1 text-xs font-medium leading-none", badgeTones[tone], className)} {...props}>{children}</span>;
}

const alertTones: Record<Tone, string> = {
  neutral: "border-[var(--vds-m3-color-outline-variant)] bg-[var(--vds-m3-color-surface-container)] text-[var(--vds-m3-color-on-surface)]",
  success: "border-success/25 bg-success/5 text-success",
  warning: "border-warning/25 bg-warning/5 text-warning",
  danger: "border-[color-mix(in_srgb,var(--vds-m3-color-error)_25%,transparent)] bg-[color-mix(in_srgb,var(--vds-m3-color-error)_5%,transparent)] text-[var(--vds-m3-color-error)]",
  info: "border-[var(--vds-m3-color-outline-variant)] bg-[var(--vds-m3-color-primary-container)] text-[var(--vds-m3-color-on-primary-container)]",
};

export function Alert({ tone = "info", title, children, className, ...props }: AlertProps) {
  const role = tone === "danger" ? "alert" : "status";
  return <div role={role} className={cn("rounded-lg border p-3 text-sm leading-6", alertTones[tone], className)} {...props}>
    {title && <p className="mb-0.5 font-semibold">{title}</p>}
    <div>{children}</div>
  </div>;
}

export function Tooltip({ content, children, className }: TooltipProps) {
  const id = useId();
  const [hovered, setHovered] = useState(false);
  const [focused, setFocused] = useState(false);
  const [touchOpen, setTouchOpen] = useState(false);
  const lastPointerType = useRef<string | null>(null);
  const isOpen = Boolean(content) && (hovered || focused || touchOpen);
  const describedBy = [children.props["aria-describedby"], content ? id : undefined]
    .filter(Boolean)
    .join(" ") || undefined;

  const trigger = cloneElement(children, {
    "aria-describedby": describedBy,
    onPointerDown: (event: ReactPointerEvent<HTMLElement>) => {
      children.props.onPointerDown?.(event);
      lastPointerType.current = event.pointerType;
    },
    onPointerCancel: (event: ReactPointerEvent<HTMLElement>) => {
      children.props.onPointerCancel?.(event);
      lastPointerType.current = null;
      setHovered(false);
      setTouchOpen(false);
    },
    onPointerEnter: (event: ReactPointerEvent<HTMLElement>) => {
      children.props.onPointerEnter?.(event);
      if (event.pointerType !== "touch") setHovered(true);
    },
    onPointerLeave: (event: ReactPointerEvent<HTMLElement>) => {
      children.props.onPointerLeave?.(event);
      if (event.pointerType !== "touch") setHovered(false);
    },
    onFocus: (event: React.FocusEvent<HTMLElement>) => {
      children.props.onFocus?.(event);
      setFocused(true);
    },
    onBlur: (event: React.FocusEvent<HTMLElement>) => {
      children.props.onBlur?.(event);
      setFocused(false);
    },
    onClick: (event: React.MouseEvent<HTMLElement>) => {
      children.props.onClick?.(event);
      if (lastPointerType.current === "touch") {
        setFocused(false);
        setTouchOpen((open) => !open);
      }
      lastPointerType.current = null;
    },
    onKeyDown: (event: React.KeyboardEvent<HTMLElement>) => {
      children.props.onKeyDown?.(event);
      if (event.key === "Escape") {
        setTouchOpen(false);
        setHovered(false);
        setFocused(false);
      }
    },
  });

  return <span className={cn("relative inline-flex", className)}>
    {trigger}
    <span
      id={id}
      role="tooltip"
      data-state={isOpen ? "open" : "closed"}
      className={cn(
        "pointer-events-none absolute bottom-full left-1/2 z-50 mb-2 w-max max-w-52 -translate-x-1/2 rounded-md bg-[var(--vds-m3-color-inverse-surface)] px-2.5 py-1.5 text-xs leading-4 text-[var(--vds-m3-color-inverse-on-surface)] shadow-lg transition-opacity",
        isOpen ? "visible opacity-100" : "invisible opacity-0",
      )}
    >{content}</span>
  </span>;
}

export function Avatar({ name, src, size = "md", className }: AvatarProps) {
  const sizeClass = { sm: "size-7 text-xs", md: "size-9 text-xs", lg: "size-12 text-sm" }[size];
  const [failedSrc, setFailedSrc] = useState<string | undefined>();
  useEffect(() => { setFailedSrc(undefined); }, [src]);
  const initials = name.trim().split(/\s+/).slice(0, 2).map((part) => part[0]).join("").toUpperCase();
  return <span role="img" aria-label={name} className={cn("inline-flex shrink-0 items-center justify-center overflow-hidden rounded-full bg-[var(--vds-m3-color-surface-container-high)] font-semibold text-[var(--vds-m3-color-on-surface-variant)]", sizeClass, className)}>
    {src && failedSrc !== src ? <img src={src} alt="" loading="lazy" decoding="async" onError={() => setFailedSrc(src)} className="size-full object-cover" /> : <span aria-hidden="true">{initials || "?"}</span>}
  </span>;
}
