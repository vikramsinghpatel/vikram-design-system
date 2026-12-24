import { useId, useState, type FormEvent, type ReactNode } from "react";

export type AuthTemplateVariant =
  | "sign-in"
  | "sign-up"
  | "password-recovery"
  | "password-reset"
  | "email-verification"
  | "otp-verification"
  | "mfa-challenge"
  | "invitation-acceptance";

export type AuthTemplateField = {
  id: string;
  label: string;
  type: "text" | "email" | "password" | "tel" | "url" | "number" | "otp" | "checkbox";
  placeholder?: string;
  autoComplete?: string;
  helperText?: ReactNode;
  required?: boolean;
  disabled?: boolean;
};

export type AuthTemplateValues = Readonly<Record<string, string | boolean>>;

export type AuthenticationTemplateProps = {
  variant: AuthTemplateVariant;
  title: string;
  description?: ReactNode;
  eyebrow?: string;
  fields: readonly AuthTemplateField[];
  submitLabel: string;
  onSubmit: (values: AuthTemplateValues) => void;
  defaultValues?: AuthTemplateValues;
  brand?: ReactNode;
  aside?: ReactNode;
  footer?: ReactNode;
  secondaryAction?: { label: string; onAction: () => void; disabled?: boolean };
  error?: ReactNode;
  success?: ReactNode;
  isSubmitting?: boolean;
  className?: string;
};

/**
 * Configurable authentication layout. Field definitions, identity, validation,
 * authentication provider, routing and persistence remain consumer-owned.
 */
export function AuthenticationTemplate({
  variant,
  title,
  description,
  eyebrow,
  fields,
  submitLabel,
  onSubmit,
  defaultValues = {},
  brand,
  aside,
  footer,
  secondaryAction,
  error,
  success,
  isSubmitting = false,
  className = "",
}: AuthenticationTemplateProps) {
  const idPrefix = useId();
  const [values, setValues] = useState<Record<string, string | boolean>>(() => {
    const initial: Record<string, string | boolean> = {};
    fields.forEach((field) => {
      initial[field.id] = defaultValues[field.id] ?? (field.type === "checkbox" ? false : "");
    });
    return initial;
  });
  const [visiblePasswords, setVisiblePasswords] = useState<Record<string, boolean>>({});

  const updateValue = (field: AuthTemplateField, value: string | boolean) => {
    setValues((current) => ({ ...current, [field.id]: value }));
  };

  const submit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    onSubmit(values);
  };

  return (
    <div
      data-auth-template={variant}
      className={"mx-auto grid w-full max-w-5xl overflow-hidden rounded-xl border border-[var(--vds-color-border)] bg-[var(--vds-color-surface)] " + (aside ? "md:grid-cols-[0.85fr_1.15fr] " : "") + className}
    >
      {aside && (
        <aside className="hidden flex-col justify-between bg-[var(--vds-color-surface-muted)] p-8 md:flex">
          {brand && <div className="text-sm font-semibold">{brand}</div>}
          <div className="my-auto py-8">{aside}</div>
        </aside>
      )}
      <section className="min-w-0 p-6 sm:p-9" aria-labelledby={idPrefix + "-title"}>
        {aside && <div className="mb-6 rounded-lg bg-[var(--vds-color-surface-muted)] p-4 md:hidden">{brand && <div className="mb-3 text-sm font-semibold">{brand}</div>}{aside}</div>}
        {brand && !aside && <div className="mb-7 text-sm font-semibold">{brand}</div>}
        {eyebrow && <p className="text-[10px] font-semibold tracking-[0.14em] text-[var(--vds-color-foreground-secondary)]">{eyebrow}</p>}
        <h2 id={idPrefix + "-title"} className="mt-2 text-2xl font-semibold tracking-tight text-[var(--vds-color-foreground)]">{title}</h2>
        {description && <div className="mt-2 text-sm leading-6 text-[var(--vds-color-foreground-secondary)]">{description}</div>}

        {error && <div className="mt-5 rounded-md border border-[var(--vds-color-danger)] p-3 text-sm text-[var(--vds-color-danger)]" role="alert">{error}</div>}
        {success && <div className="mt-5 rounded-md border border-[var(--vds-color-success)] p-3 text-sm" role="status">{success}</div>}

        <form onSubmit={submit} className="mt-6 space-y-4">
          {fields.map((field) => {
            const inputId = idPrefix + "-" + field.id;
            const helperId = field.helperText ? inputId + "-help" : undefined;
            const value = values[field.id];
            if (field.type === "checkbox") {
              return (
                <div key={field.id}>
                  <label htmlFor={inputId} className="flex items-start gap-2 text-sm">
                    <input id={inputId} type="checkbox" checked={Boolean(value)}
                      onChange={(event) => updateValue(field, event.target.checked)}
                      required={field.required} disabled={field.disabled}
                      aria-describedby={helperId}
                      className="mt-0.5 accent-[var(--vds-color-primary)]" />
                    <span>{field.label}</span>
                  </label>
                  {field.helperText && <div id={helperId} className="ml-6 mt-1 text-xs text-[var(--vds-color-foreground-secondary)]">{field.helperText}</div>}
                </div>
              );
            }
            const isPassword = field.type === "password";
            const inputType = field.type === "otp" ? "text" : isPassword && visiblePasswords[field.id] ? "text" : isPassword ? "password" : field.type;
            return (
              <div key={field.id}>
                <label htmlFor={inputId} className="mb-1.5 block text-sm font-medium text-[var(--vds-color-foreground)]">{field.label}</label>
                <div className="relative">
                  <input
                    id={inputId}
                    type={inputType}
                    value={typeof value === "string" ? value : ""}
                    onChange={(event) => updateValue(field, field.type === "otp" ? event.target.value.replace(/\D/g, "").slice(0, 8) : event.target.value)}
                    placeholder={field.placeholder}
                    autoComplete={field.autoComplete}
                    required={field.required}
                    disabled={field.disabled}
                    inputMode={field.type === "otp" ? "numeric" : field.type === "tel" ? "tel" : undefined}
                    pattern={field.type === "otp" ? "[0-9]*" : undefined}
                    aria-describedby={helperId}
                    className="w-full rounded-md border border-[var(--vds-color-border)] bg-[var(--vds-color-surface)] px-3 py-2.5 text-sm text-[var(--vds-color-foreground)] outline-none placeholder:text-[var(--vds-color-foreground-tertiary)] focus-visible:ring-2 focus-visible:ring-[var(--vds-color-focus)] disabled:cursor-not-allowed disabled:opacity-50"
                  />
                  {isPassword && (
                    <button type="button" onClick={() => setVisiblePasswords((current) => ({ ...current, [field.id]: !current[field.id] }))}
                      aria-label={(visiblePasswords[field.id] ? "Hide " : "Show ") + field.label}
                      className="absolute inset-y-0 right-3 rounded-sm px-1 text-xs font-medium text-[var(--vds-color-foreground-secondary)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--vds-color-focus)]">
                      {visiblePasswords[field.id] ? "Hide" : "Show"}
                    </button>
                  )}
                </div>
                {field.helperText && <p id={helperId} className="mt-1 text-xs text-[var(--vds-color-foreground-secondary)]">{field.helperText}</p>}
              </div>
            );
          })}
          <button type="submit" disabled={isSubmitting}
            className="inline-flex w-full items-center justify-center rounded-md bg-[var(--vds-color-primary)] px-4 py-2.5 text-sm font-semibold text-[var(--vds-color-on-primary)] hover:opacity-90 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--vds-color-focus)] disabled:cursor-not-allowed disabled:opacity-50">
            {isSubmitting ? "Please wait…" : submitLabel}
          </button>
          {secondaryAction && (
            <button type="button" disabled={secondaryAction.disabled} onClick={secondaryAction.onAction}
              className="w-full rounded-md px-4 py-2 text-sm font-medium text-[var(--vds-color-foreground-secondary)] hover:text-[var(--vds-color-foreground)] disabled:opacity-50">
              {secondaryAction.label}
            </button>
          )}
        </form>
        {footer && <div className="mt-6 text-center text-xs text-[var(--vds-color-foreground-secondary)]">{footer}</div>}
      </section>
    </div>
  );
}
