import { AlertCircle, AlertTriangle, Check, Info } from "lucide-react";
import { cn } from "../../../lib/cn";

export type ToastTone = "success" | "info" | "warning" | "danger";
export type ToastProps = { title: string; message: string; tone?: ToastTone };

export function Toast({ title, message, tone = "success" }: ToastProps) {
  const toneClass = {
    success: "border-success/30",
    info: "border-focus/30",
    warning: "border-warning/30",
    danger: "border-danger/30",
  }[tone];
  const iconClass = {
    success: "text-success",
    info: "text-focus",
    warning: "text-warning",
    danger: "text-danger",
  }[tone];
  const Icon = {
    success: Check,
    info: Info,
    warning: AlertTriangle,
    danger: AlertCircle,
  }[tone];

  return (
    <div
      role={tone === "danger" ? "alert" : "status"}
      className={cn("flex max-w-sm gap-3 rounded-lg border bg-surface p-4 shadow-lg", toneClass)}
    >
      <Icon aria-hidden="true" className={cn("mt-0.5 size-4 shrink-0", iconClass)} />
      <div>
        <p className="text-xs font-semibold text-foreground">{title}</p>
        <p className="mt-1 text-xs leading-5 text-foreground-secondary">{message}</p>
      </div>
    </div>
  );
}
