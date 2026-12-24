import { useEffect, useRef, useState, type FormEvent, type KeyboardEvent, type ClipboardEvent } from "react";
import { Button, Card, Checkbox, Input } from "../components/ui";

type AuthMode = "login" | "mobile" | "register" | "otp" | "forgot" | "reset" | "email" | "mfa" | "invite";

function AuthScreen({ mode }: { mode: AuthMode }) {
  const [submitted, setSubmitted] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [remember, setRemember] = useState(true);
  const [code, setCode] = useState("");
  useEffect(() => {
    if (mode !== "otp" || typeof window === "undefined" || !("OTPCredential" in window)) return;
    const controller = new AbortController();
    navigator.credentials.get({ otp: { transport: ["sms"] }, signal: controller.signal } as CredentialRequestOptions)
      .then((credential) => {
        const receivedCode = (credential as (Credential & { code?: string }) | null)?.code;
        if (receivedCode) setCode(receivedCode.replace(/\D/g, "").slice(0, 6));
      })
      .catch(() => undefined);
    return () => controller.abort();
  }, [mode]);
  const copy: Record<AuthMode, { eyebrow: string; title: string; description: string; action: string }> = {
    login: { eyebrow: "WELCOME BACK", title: "Sign in to your account", description: "Enter your work email and password to continue.", action: "Sign in" },
    mobile: { eyebrow: "WELCOME BACK", title: "Sign in with your phone", description: "Enter your mobile number and we’ll send you a one-time code.", action: "Send verification code" },
    register: { eyebrow: "GET STARTED", title: "Create your account", description: "Start with your work email. No credit card required.", action: "Create account" },
    otp: { eyebrow: "SECURITY CHECK", title: "Verify your phone number", description: "Enter the 6-digit code we sent to +91 •••••• 4821.", action: "Verify and continue" },
    forgot: { eyebrow: "ACCOUNT RECOVERY", title: "Forgot your password?", description: "Enter your account email and we'll send you a reset link.", action: "Send reset link" },
    reset: { eyebrow: "NEW PASSWORD", title: "Create a new password", description: "Choose a strong password you haven't used before.", action: "Update password" },
    email: { eyebrow: "CHECK YOUR INBOX", title: "Verify your email address", description: "We sent a verification link to alex@company.com. Open it to activate your account.", action: "I've verified my email" },
    mfa: { eyebrow: "TWO-STEP VERIFICATION", title: "Confirm it's really you", description: "Enter the code from your authenticator app to continue.", action: "Confirm identity" },
    invite: { eyebrow: "TEAM INVITATION", title: "Join the Acme workspace", description: "Alex Morgan invited you to collaborate with the team.", action: "Accept invitation" },
  };
  const current = copy[mode];
  const [verificationError, setVerificationError] = useState(false);
  const submit = (event: FormEvent<HTMLFormElement>) => { event.preventDefault(); if (mode === "otp" || mode === "mfa") { if (code !== "123456") { setVerificationError(true); return; } } setSubmitted(true); };
  return <div className="mx-auto grid w-full max-w-4xl overflow-hidden rounded-xl border border-border bg-surface md:grid-cols-[0.85fr_1.15fr]">
    <aside className="hidden flex-col justify-between bg-surface-muted p-8 md:flex">
      <div className="flex items-center gap-2 text-sm font-semibold"><span className="material-symbols-rounded text-xl">deployed_code</span> Acme workspace</div>
      <div><p className="text-[10px] font-semibold tracking-[0.16em] text-foreground-tertiary">ONE WORKSPACE. CLEAR FOCUS.</p><h2 className="mt-3 text-2xl font-semibold leading-tight tracking-tight">A calmer way to do your best work.</h2><p className="mt-3 text-sm leading-6 text-foreground-secondary">Bring your team, projects and ideas together in one focused workspace.</p></div>
      <p className="text-[11px] text-foreground-tertiary">Secure access · Built for teams</p>
    </aside>
    <section className="p-6 sm:p-9">
      <div className="mb-7 md:hidden"><span className="material-symbols-rounded text-xl">deployed_code</span><span className="ml-2 text-sm font-semibold">Acme workspace</span></div>
      <p className="text-[10px] font-semibold tracking-[0.14em] text-foreground-tertiary">{current.eyebrow}</p>
      <h2 className="mt-2 text-2xl font-semibold tracking-tight">{current.title}</h2>
      <p className="mt-2 text-sm leading-6 text-foreground-secondary">{current.description}</p>
      {submitted ? <Card padding="md" className="mt-6"><div className="flex items-start gap-3"><span className="material-symbols-rounded text-xl text-success">check_circle</span><div><p className="text-sm font-semibold">Action completed in preview</p><p className="mt-1 text-xs leading-5 text-foreground-secondary">This is a UI demonstration. Connect your authentication provider to enable real account actions.</p></div></div><Button className="mt-4" size="sm" variant="outline" onClick={() => setSubmitted(false)}>Back to form</Button></Card> : <form onSubmit={submit} className="mt-6 space-y-4">
        {(mode === "register" || mode === "invite") && <Input label="Full name" placeholder="Alex Morgan" autoComplete="name" required />}
        {(mode === "login" || mode === "register" || mode === "forgot" || mode === "invite") && <Input label="Work email" type="email" placeholder="you@company.com" autoComplete="email" required />}
        {mode === "mobile" && <div className="space-y-1.5"><label className="block text-xs font-medium text-foreground" htmlFor="mobile-login-phone">Mobile number</label><div className="flex h-10 overflow-hidden rounded-[var(--radius-control)] border border-border bg-surface focus-within:border-focus focus-within:ring-2 focus-within:ring-focus/20"><span className="flex items-center border-r border-border px-3 text-sm text-foreground-secondary">🇮🇳 +91</span><input id="mobile-login-phone" type="tel" inputMode="numeric" autoComplete="tel-national" placeholder="98765 43210" className="min-w-0 flex-1 bg-transparent px-3 text-sm outline-none" required /></div></div>}
        {mode === "login" && <><div className="relative"><Input label="Password" type={showPassword ? "text" : "password"} placeholder="Enter your password" autoComplete="current-password" required /><button type="button" onClick={() => setShowPassword((v) => !v)} className="absolute right-3 top-[34px] text-[11px] font-medium text-foreground-secondary">{showPassword ? "Hide" : "Show"}</button></div><div className="flex items-center justify-between gap-3"><Checkbox label="Remember me" checked={remember} onChange={(event) => setRemember(event.currentTarget.checked)} /><a href="/templates/forgot-password" className="text-xs font-medium text-primary hover:underline">Forgot password?</a></div></>}
        {(mode === "register" || mode === "reset" || mode === "invite") && <Input label="Create password" type="password" placeholder="At least 8 characters" autoComplete="new-password" required />}
        {(mode === "otp" || mode === "mfa") && <VerificationCode value={code} onChange={(value) => { setCode(value); setVerificationError(false); }} error={verificationError} mode={mode} />}
        {mode === "reset" && <Input label="Confirm new password" type="password" placeholder="Re-enter your password" autoComplete="new-password" required />}
        {mode === "email" && <div className="rounded-lg border border-border bg-surface-muted p-3"><p className="text-xs font-medium">alex@company.com</p><p className="mt-1 text-[11px] text-foreground-secondary">Didn't receive the email? Check spam or request another link.</p><Button type="button" variant="link" size="sm" className="mt-2" onClick={() => setSubmitted(true)}>Resend verification email</Button></div>}
        <Button type="submit" className="w-full" disabled={(mode === "otp" || mode === "mfa") && !/^[0-9]{6}$/.test(code)}>{current.action}<span className="material-symbols-rounded text-base">arrow_forward</span></Button>
        {(mode === "login" || mode === "mobile" || mode === "register") && <><div className="relative py-1 text-center"><span className="bg-surface px-2 text-[10px] text-foreground-tertiary">OR CONTINUE WITH</span><span className="absolute inset-x-0 top-1/2 -z-10 border-t border-border" /></div><Button type="button" variant="outline" className="w-full"><span className="material-symbols-rounded text-base">account_circle</span> Continue with Google</Button></>}
      </form>}
      <p className="mt-6 text-center text-[11px] text-foreground-tertiary">By continuing, you agree to the Terms and Privacy Policy.</p>
    </section>
  </div>;
}

// Six visual cells, with native text inputs and a single tab stop for the group.
function VerificationCode({ value, onChange, error, mode }: {
  value: string; onChange: (value: string) => void; error: boolean; mode: "otp" | "mfa";
}) {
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
    <p id="verification-code-label" className="text-xs font-medium text-foreground">6-digit verification code</p>
    <div role="group" aria-labelledby="verification-code-label" aria-describedby="verification-code-hint" className="grid max-w-sm grid-cols-6 gap-2">
      {Array.from({ length: 6 }, (_, index) => <input
        key={index} ref={(element) => { refs.current[index] = element; }}
        type="text" inputMode="numeric" autoComplete={index === 0 ? "one-time-code" : "off"}
        aria-label={`Digit ${index + 1} of 6`} aria-invalid={error || undefined}
        aria-describedby={error ? "verification-code-error" : "verification-code-hint"}
        value={value[index] === " " ? "" : (value[index] || "")} maxLength={6} tabIndex={index === 0 ? 0 : -1}
        onFocus={(event) => event.currentTarget.select()}
        onChange={(event) => { if (event.currentTarget.value) insert(index, event.currentTarget.value); else { const cells = Array.from({ length: 6 }, (_, i) => value[i] || " "); cells[index] = " "; onChange(cells.join("")); } }}
        onKeyDown={(event) => keyDown(event, index)} onPaste={(event) => paste(event, index)}
        className="h-12 min-w-0 rounded-[var(--radius-control)] border border-border-strong bg-surface text-center text-lg font-semibold text-foreground outline-none focus:border-focus focus-visible:border-focus aria-invalid:border-danger"
      />)}
    </div>
    <p id="verification-code-hint" className="text-xs text-foreground-secondary">Type or paste the code. Demo code: 123456.</p>
    {error && <p id="verification-code-error" role="alert" className="text-xs text-danger">Invalid code. Please try again.</p>}
    {mode === "otp" && <div className="flex flex-wrap items-center gap-2 text-xs text-foreground-secondary">
      <span>Didn’t receive the code?</span>
      <Button type="button" size="sm" variant="link" disabled={seconds > 0} onClick={() => {
        onChange(""); setSeconds(30); setNotice("New demo code requested."); focus(0);
      }}>{seconds > 0 ? `Resend in ${seconds}s` : "Resend code"}</Button>
      {notice && <span role="status">{notice}</span>}
    </div>}
  </div>;
}

export function LoginTemplate() { return <AuthScreen mode="login" />; }
export function MobileLoginTemplate() { return <AuthScreen mode="mobile" />; }
export function RegisterTemplate() { return <AuthScreen mode="register" />; }
export function OtpVerificationTemplate() { return <AuthScreen mode="otp" />; }
export function ForgotPasswordTemplate() { return <AuthScreen mode="forgot" />; }
export function ResetPasswordTemplate() { return <AuthScreen mode="reset" />; }
export function EmailVerificationTemplate() { return <AuthScreen mode="email" />; }
export function MfaChallengeTemplate() { return <AuthScreen mode="mfa" />; }
export function InviteAcceptanceTemplate() { return <AuthScreen mode="invite" />; }
