import { useState, type FormEvent, type ReactNode } from "react";

export type MultiStepFormStep = {
  id: string;
  title: string;
  description?: ReactNode;
  content: ReactNode;
};

export type MultiStepFormProps = {
  steps: readonly MultiStepFormStep[];
  onComplete: () => void | Promise<void>;
  validateStep?: (step: MultiStepFormStep, index: number) => boolean | Promise<boolean>;
  onStepChange?: (step: MultiStepFormStep, index: number) => void;
  nextLabel?: string;
  backLabel?: string;
  completeLabel?: string;
  validationMessage?: ReactNode;
  className?: string;
};

/** Sequential form flow with async step validation and consumer-owned submission. */
export function MultiStepForm({
  steps,
  onComplete,
  validateStep,
  onStepChange,
  nextLabel = "Continue",
  backLabel = "Back",
  completeLabel = "Complete",
  validationMessage,
  className = "",
}: MultiStepFormProps) {
  const [stepIndex, setStepIndex] = useState(0);
  const [busy, setBusy] = useState(false);
  const [localError, setLocalError] = useState("");
  const step = steps[stepIndex];
  const isLastStep = stepIndex === steps.length - 1;

  const submit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!step || busy) return;
    setBusy(true);
    setLocalError("");
    try {
      const valid = validateStep ? await validateStep(step, stepIndex) : true;
      if (!valid) {
        setLocalError("Please review this step before continuing.");
        return;
      }
      if (isLastStep) {
        await onComplete();
      } else {
        const nextIndex = stepIndex + 1;
        setStepIndex(nextIndex);
        onStepChange?.(steps[nextIndex], nextIndex);
      }
    } catch (error) {
      setLocalError(error instanceof Error ? error.message : "Unable to continue. Please try again.");
    } finally {
      setBusy(false);
    }
  };

  const goBack = () => {
    if (busy || stepIndex === 0) return;
    const previousIndex = stepIndex - 1;
    setStepIndex(previousIndex);
    setLocalError("");
    onStepChange?.(steps[previousIndex], previousIndex);
  };

  if (!steps.length) {
    return <section className={className} aria-label="Multi-step form">No steps have been configured.</section>;
  }

  return (
    <section className={"w-full rounded-lg border border-[var(--vds-color-border)] bg-[var(--vds-color-surface)] p-4 sm:p-6 " + className} aria-label="Multi-step form">
      <ol className="mb-6 flex items-center gap-2" aria-label="Form progress">
        {steps.map((item, index) => (
          <li key={item.id} className="flex min-w-0 flex-1 items-center gap-2">
            <span
              aria-current={index === stepIndex ? "step" : undefined}
              className={"grid size-7 shrink-0 place-items-center rounded-full text-xs font-semibold " + (index < stepIndex ? "bg-[var(--vds-color-primary)] text-[var(--vds-color-on-primary)]" : index === stepIndex ? "border-2 border-[var(--vds-color-primary)] text-[var(--vds-color-foreground)]" : "bg-[var(--vds-color-surface-muted)] text-[var(--vds-color-foreground-secondary)]")}
            >
              {index + 1}
            </span>
            <span className={"hidden truncate text-xs sm:block " + (index === stepIndex ? "font-semibold text-[var(--vds-color-foreground)]" : "text-[var(--vds-color-foreground-secondary)]")}>{item.title}</span>
            {index < steps.length - 1 && <span aria-hidden="true" className="h-px min-w-2 flex-1 bg-[var(--vds-color-border)]" />}
          </li>
        ))}
      </ol>
      <form onSubmit={submit}>
        <header className="mb-5">
          <p className="text-xs text-[var(--vds-color-foreground-secondary)]">Step {stepIndex + 1} of {steps.length}</p>
          <h2 className="mt-1 text-lg font-semibold text-[var(--vds-color-foreground)]">{step.title}</h2>
          {step.description && <div className="mt-1 text-sm text-[var(--vds-color-foreground-secondary)]">{step.description}</div>}
        </header>
        <div>{step.content}</div>
        {(localError || validationMessage) && (
          <div className="mt-4 rounded-md border border-[var(--vds-color-danger)] p-3 text-sm text-[var(--vds-color-danger)]" role="alert">
            {validationMessage ?? localError}
          </div>
        )}
        <footer className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-[var(--vds-color-border)] pt-4">
          <button type="button" onClick={goBack} disabled={stepIndex === 0 || busy}
            className="rounded-md border border-[var(--vds-color-border)] px-4 py-2 text-sm font-medium disabled:cursor-not-allowed disabled:opacity-50 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--vds-color-focus)]">
            {backLabel}
          </button>
          <button type="submit" disabled={busy}
            className="rounded-md bg-[var(--vds-color-primary)] px-4 py-2 text-sm font-semibold text-[var(--vds-color-on-primary)] disabled:cursor-not-allowed disabled:opacity-50 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--vds-color-focus)]">
            {busy ? "Please wait…" : isLastStep ? completeLabel : nextLabel}
          </button>
        </footer>
      </form>
    </section>
  );
}
