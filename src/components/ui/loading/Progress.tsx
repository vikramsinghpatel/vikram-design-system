import { cn } from "../../../lib/cn";

type ProgressProps = {
  value: number;
  max?: number;
  label?: string;
  labelId?: string;
  showValue?: boolean;
  className?: string;
};

export function Progress({ value, max = 100, label, labelId, showValue = true, className }: ProgressProps) {
  const safeMax = Number.isFinite(max) && max > 0 ? max : 100;
  const safeValue = Number.isFinite(value) ? Math.min(safeMax, Math.max(0, value)) : 0;
  const percent = (safeValue / safeMax) * 100;

  return (
    <div className={cn("w-full", className)}>
      {(label || showValue) && (
        <div className="mb-2 flex items-center justify-between gap-3 text-xs">
          {label && <span id={labelId} className="font-medium text-foreground">{label}</span>}
          {showValue && <span className="tabular-nums text-foreground-secondary">{Math.round(percent)}%</span>}
        </div>
      )}
      <div
        role="progressbar"
        aria-label={label ? undefined : labelId ? undefined : "Progress"}
        aria-labelledby={labelId}
        aria-valuemin={0}
        aria-valuemax={safeMax}
        aria-valuenow={safeValue}
        className="h-2 overflow-hidden rounded-full bg-surface-subtle"
      >
        <div className="h-full rounded-full bg-primary transition-[width] duration-200 motion-reduce:transition-none" style={{ width: percent + "%" }} />
      </div>
    </div>
  );
}
