import { useEffect, useId, useRef, useState, type KeyboardEvent, type ClipboardEvent } from "react";
import { Button } from "./ui";

// Six visual cells, with native text inputs and a single tab stop for the group.
export function VerificationCode({ value, onChange, error, mode }: {
  value: string; onChange: (value: string) => void; error: boolean; mode: "otp" | "mfa";
}) {
  const id = useId();
  const refs = useRef<Array<HTMLInputElement | null>>([]);
  const [seconds, setSeconds] = useState(30);
  const [notice, setNotice] = useState("");
  useEffect(() => {
    if (seconds <= 0) return;
    const timer = window.setTimeout(() => setSeconds((n) => Math.max(0, n - 1)), 1000);
    return () => window.clearTimeout(timer);
  }, [seconds]);
  const focus = (index: number) => { refs.current[index]?.focus(); refs.current[index]?.select(); };
  const insert = (index: number, text: string) => {
    const digits = text.replace(/\D/g, "").slice(0, 6 - index);
    if (!digits) return;
    const cells = Array.from({ length: 6 }, (_, i) => value[i] || " ");
    [...digits].forEach((digit, offset) => { cells[index + offset] = digit; });
    onChange(cells.join(""));
    setNotice("");
    focus(Math.min(index + digits.length, 5));
  };
  const keyDown = (event: KeyboardEvent<HTMLInputElement>, index: number) => {
    if (event.key === "ArrowLeft" && index > 0) { event.preventDefault(); focus(index - 1); }
    if (event.key === "ArrowRight" && index < 5) { event.preventDefault(); focus(index + 1); }
    if (event.key === "Backspace") {
      event.preventDefault();
      const target = value[index] && value[index] !== " " ? index : Math.max(0, index - 1);
      const cells = Array.from({ length: 6 }, (_, i) => value[i] || " ");
      cells[target] = " ";
      onChange(cells.join(""));
      focus(target);
    }
  };
  const paste = (event: ClipboardEvent<HTMLInputElement>, index: number) => {
    event.preventDefault();
    const text = event.clipboardData.getData("text");
    insert(text.replace(/\D/g, "").length >= 6 ? 0 : index, text);
  };
  return <div className="space-y-2">
    <p id={`${id}-label`} className="text-xs font-medium text-foreground">6-digit verification code</p>
    <div role="group" aria-labelledby={`${id}-label`} aria-describedby={`${id}-hint`} className="grid max-w-sm grid-cols-6 gap-2">
      {Array.from({ length: 6 }, (_, index) => <input
        key={index} ref={(element) => { refs.current[index] = element; }}
        type="text" inputMode="numeric" autoComplete={index === 0 ? "one-time-code" : "off"}
        aria-label={`Digit ${index + 1} of 6`} aria-invalid={error || undefined}
        aria-describedby={error ? `${id}-error` : `${id}-hint`}
        value={value[index] === " " ? "" : (value[index] || "")} maxLength={6} tabIndex={index === 0 ? 0 : -1}
        onFocus={(event) => event.currentTarget.select()}
        onChange={(event) => { if (event.currentTarget.value) insert(index, event.currentTarget.value); else { const cells = Array.from({ length: 6 }, (_, i) => value[i] || " "); cells[index] = " "; onChange(cells.join("")); } }}
        onKeyDown={(event) => keyDown(event, index)} onPaste={(event) => paste(event, index)}
        className="h-12 min-w-0 rounded-[var(--radius-control)] border border-border-strong bg-surface text-center text-lg font-semibold text-foreground outline-none focus:border-focus focus-visible:border-focus aria-invalid:border-danger"
      />)}
    </div>
    <p id={`${id}-hint`} className="text-xs text-foreground-secondary">Type or paste the code. Demo code: 123456.</p>
    {error && <p id={`${id}-error`} role="alert" className="text-xs text-danger">Invalid code. Please try again.</p>}
    {mode === "otp" && <div className="flex flex-wrap items-center gap-2 text-xs text-foreground-secondary">
      <span>Didn’t receive the code?</span>
      <Button type="button" size="sm" variant="link" disabled={seconds > 0} onClick={() => {
        onChange(""); setSeconds(30); setNotice("New demo code requested."); focus(0);
      }}>{seconds > 0 ? `Resend in ${seconds}s` : "Resend code"}</Button>
      {notice && <span role="status">{notice}</span>}
    </div>}
  </div>;
}

