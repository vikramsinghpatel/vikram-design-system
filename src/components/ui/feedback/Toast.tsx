import { cn } from "../../../lib/cn";
export type ToastTone = "success" | "info" | "warning" | "danger";
export type ToastProps = { title: string; message: string; tone?: ToastTone };
export function Toast({ title, message, tone = "success" }: ToastProps) {
  const toneClass = { success: "border-success/30", info: "border-focus/30", warning: "border-warning/30", danger: "border-danger/30" }[tone];
  return <div role={tone === "danger" ? "alert" : "status"} aria-live={tone === "danger" ? "assertive" : "polite"} className={cn("flex max-w-sm gap-3 rounded-lg border bg-surface p-4 shadow-lg", toneClass)}>
    <span aria-hidden="true" className={cn("material-symbols-rounded text-lg", tone === "success" ? "text-success" : tone === "warning" ? "text-warning" : tone === "danger" ? "text-danger" : "text-focus")}>{tone === "success" ? "check_circle" : tone === "danger" ? "error" : "info"}</span>
    <div><p className="text-xs font-semibold text-foreground">{title}</p><p className="mt-1 text-xs leading-5 text-foreground-secondary">{message}</p></div>
  </div>;
}
