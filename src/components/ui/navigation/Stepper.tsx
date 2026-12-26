import { cn } from "../../../lib/cn";

export type StepperStep = { id: string; label: string; description?: string; optional?: boolean; disabled?: boolean };
export type StepperProps = {
  steps: StepperStep[];
  activeStep: number;
  onStepChange?: (index: number) => void;
  orientation?: "horizontal" | "vertical";
  linear?: boolean;
  className?: string;
};

export function Stepper({ steps, activeStep, onStepChange, orientation = "horizontal", linear = true, className }: StepperProps) {
  const vertical = orientation === "vertical";
  return (
    <nav aria-label="Progress" className={cn("min-w-0", className)}>
      <ol className={cn("flex", vertical ? "flex-col gap-0" : "flex-row items-start")}>
        {steps.map((step, index) => {
          const complete = index < activeStep;
          const current = index === activeStep;
          const canNavigate = !!onStepChange && !step.disabled && (!linear || complete || current);
          return (
            <li key={step.id} className={cn("relative min-w-0", vertical ? "pb-6 last:pb-0" : "flex-1")}>
              {!vertical && index < steps.length - 1 && <span aria-hidden="true" className={cn("absolute left-5 right-0 top-5 h-px", complete ? "bg-[var(--vds-m3-color-primary)]" : "bg-[var(--vds-m3-color-outline-variant)]")} />}
              {vertical && index < steps.length - 1 && <span aria-hidden="true" className={cn("absolute bottom-0 left-5 top-10 w-px", complete ? "bg-[var(--vds-m3-color-primary)]" : "bg-[var(--vds-m3-color-outline-variant)]")} />}
              <div className={cn("relative flex min-w-0", vertical ? "items-start gap-3" : "flex-col items-start gap-2 pr-3")}>
                {canNavigate ? (
                  <button type="button" onClick={() => onStepChange?.(index)} aria-current={current ? "step" : undefined}
                    className="inline-flex items-center gap-3 rounded-md text-left focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--vds-m3-color-primary)]">
                    <StepMarker index={index} complete={complete} current={current} />
                    <span className={cn("min-w-0 text-sm font-medium", current ? "text-[var(--vds-m3-color-on-surface)]" : "text-[var(--vds-m3-color-on-surface-variant)]")}>{step.label}</span>
                  </button>
                ) : (
                  <div aria-current={current ? "step" : undefined} className={cn("flex items-center gap-3", !vertical && "flex-col items-start gap-2")}>
                    <StepMarker index={index} complete={complete} current={current} />
                    <span className={cn("min-w-0 text-sm font-medium", current ? "text-[var(--vds-m3-color-on-surface)]" : "text-[var(--vds-m3-color-on-surface-variant)]")}>{step.label}</span>
                  </div>
                )}
                {step.description && <p className={cn("text-xs text-[var(--vds-m3-color-on-surface-variant)]", vertical ? "ml-11" : "mt-0.5")}>{step.description}</p>}
                {step.optional && <span className={cn("text-xs text-[var(--vds-m3-color-on-surface-variant)]", vertical ? "ml-11" : "")}>Optional</span>}
              </div>
            </li>
          );
        })}
      </ol>
    </nav>
  );
}

function StepMarker({ index, complete, current }: { index: number; complete: boolean; current: boolean }) {
  return <span aria-hidden="true" className={cn("z-10 inline-flex size-10 shrink-0 items-center justify-center rounded-full border text-sm font-semibold",
    complete ? "border-[var(--vds-m3-color-primary)] bg-[var(--vds-m3-color-primary)] text-white" :
    current ? "border-2 border-[var(--vds-m3-color-primary)] bg-[var(--vds-m3-color-surface)] text-[var(--vds-m3-color-primary)]" :
    "border-[var(--vds-m3-color-outline)] bg-[var(--vds-m3-color-surface)] text-[var(--vds-m3-color-on-surface-variant)]")}>{complete ? "✓" : index + 1}</span>;
}
