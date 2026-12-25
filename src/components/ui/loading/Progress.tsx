import { useId } from "react";
import { cn } from "../../../lib/cn";

export type ProgressProps = {
  value: number;
  max?: number;
  label?: string;
  labelId?: string;
  showValue?: boolean;
  className?: string;
};

export function Progress({ value, max = 100, label, labelId, showValue = true, className }: ProgressProps) {
  const generatedLabelId = useId();
  const safeMax = Number.isFinite(max) && max > 0 ? max : 100;
  const safeValue = Number.isFinite(value) ? Math.min(safeMax, Math.max(0, value)) : 0;
  const percent = (safeValue / safeMax) * 100;
  const accessibleLabelId = labelId ?? (label ? generatedLabelId : undefined);

  return (
    <div className={cn("w-full", className)}>
      {(label || showValue) && (
        <div className="mb-2 flex items-center justify-between gap-3 text-xs">
          {label && <span id={accessibleLabelId ?? generatedLabelId} className="font-medium text-[var(--vds-m3-color-on-surface)]">{label}</span>}
          {showValue && <span aria-hidden="true" className="tabular-nums text-[var(--vds-m3-color-on-surface-variant)]">{Math.round(percent)}%</span>}
        </div>
      )}
      <div
        role="progressbar"
        aria-label={accessibleLabelId ? undefined : "Progress"}
        aria-labelledby={accessibleLabelId}
        aria-valuemin={0}
        aria-valuemax={safeMax}
        aria-valuenow={safeValue}
        aria-valuetext={`${Math.round(percent)}%`}
        className="h-2 overflow-hidden rounded-full bg-[var(--vds-m3-color-surface-container-high)]"
      >
        <div className="h-full rounded-full bg-[var(--vds-m3-color-primary)] transition-[width] duration-200 motion-reduce:transition-none" style={{ width: percent + "%" }} />
      </div>
    </div>
  );
}
