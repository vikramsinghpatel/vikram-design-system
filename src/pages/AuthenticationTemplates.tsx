import { useEffect, useState, type FormEvent } from "react";
import { ArrowRight, Boxes, CheckCircle2, UserCircle2 } from "lucide-react";
import { VerificationCode } from "../components/VerificationCode";
import { Button, Card, Checkbox, Input } from "../components/ui";

export type AuthLoginMethod = "email" | "phone";
type AuthMode = "login" | "register" | "otp" | "forgot" | "reset" | "email" | "mfa" | "invite";

function AuthScreen({ mode, loginMethod = "email" }: { mode: AuthMode; loginMethod?: AuthLoginMethod }) {
  const [submitted, setSubmitted] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [remember, setRemember] = useState(true);
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [passwordError, setPasswordError] = useState("");
  const [socialNotice, setSocialNotice] = useState("");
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
    register: { eyebrow: "GET STARTED", title: "Create your account", description: "Start with your work email. No credit card required.", action: "Create account" },
    otp: { eyebrow: "SECURITY CHECK", title: "Verify your phone number", description: "Enter the 6-digit code we sent to +91 •••••• 4821.", action: "Verify and continue" },
    forgot: { eyebrow: "ACCOUNT RECOVERY", title: "Forgot your password?", description: "Enter your account email and we'll send you a reset link.", action: "Send reset link" },
    reset: { eyebrow: "NEW PASSWORD", title: "Create a new password", description: "Choose a strong password you haven't used before.", action: "Update password" },
    email: { eyebrow: "CHECK YOUR INBOX", title: "Verify your email address", description: "We sent a verification link to alex@company.com. Open it to activate your account.", action: "I've verified my email" },
    mfa: { eyebrow: "TWO-STEP VERIFICATION", title: "Confirm it's really you", description: "Enter the code from your authenticator app to continue.", action: "Confirm identity" },
    invite: { eyebrow: "TEAM INVITATION", title: "Join the Acme workspace", description: "Alex Morgan invited you to collaborate with the team.", action: "Accept invitation" },
  };
  const current = mode === "login" && loginMethod === "phone"
    ? { ...copy.login, title: "Sign in with your phone", description: "Enter your mobile number and we’ll send you a one-time code.", action: "Send verification code" }
    : copy[mode];
  const [verificationError, setVerificationError] = useState(false);
  const submit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (mode === "reset" && password !== confirmPassword) {
      setPasswordError("Passwords do not match.");
      return;
    }
    if (mode === "otp" || mode === "mfa") {
      if (code !== "123456") { setVerificationError(true); return; }
    }
    setPasswordError("");
    setSubmitted(true);
  };
  return <div className="mx-auto grid w-full max-w-4xl overflow-hidden rounded-xl border border-border bg-surface md:grid-cols-[0.85fr_1.15fr]">
    <aside className="hidden flex-col justify-between bg-surface-muted p-8 md:flex">
      <div className="flex items-center gap-2 text-sm font-semibold"><Boxes aria-hidden="true" className="text-xl" /> Acme workspace</div>
      <div><p className="text-xs font-semibold tracking-[0.16em] text-foreground-tertiary">ONE WORKSPACE. CLEAR FOCUS.</p><h2 className="mt-3 text-2xl font-semibold leading-tight tracking-tight">A calmer way to do your best work.</h2><p className="mt-3 text-sm leading-6 text-foreground-secondary">Bring your team, projects and ideas together in one focused workspace.</p></div>
      <p className="text-xs text-foreground-tertiary">Secure access · Built for teams</p>
    </aside>
    <section className="p-6 sm:p-9">
      <div className="mb-7 md:hidden"><Boxes aria-hidden="true" className="text-xl" /><span className="ml-2 text-sm font-semibold">Acme workspace</span></div>
      <p className="text-xs font-semibold tracking-[0.14em] text-foreground-tertiary">{current.eyebrow}</p>
      <h2 className="mt-2 text-2xl font-semibold tracking-tight">{current.title}</h2>
      <p className="mt-2 text-sm leading-6 text-foreground-secondary">{current.description}</p>
      {submitted ? <Card padding="md" className="mt-6"><div className="flex items-start gap-3"><CheckCircle2 aria-hidden="true" className="text-xl text-success" /><div><p className="text-sm font-semibold">Action completed in preview</p><p className="mt-1 text-xs leading-5 text-foreground-secondary">This is a UI demonstration. Connect your authentication provider to enable real account actions.</p></div></div><Button className="mt-4" size="sm" variant="outline" onClick={() => setSubmitted(false)}>Back to form</Button></Card> : <form onSubmit={submit} className="mt-6 space-y-4">
        {(mode === "register" || mode === "invite") && <Input label="Full name" placeholder="Alex Morgan" autoComplete="name" required />}
        {((mode === "login" && loginMethod === "email") || mode === "register" || mode === "forgot" || mode === "invite") && <Input label="Work email" type="email" placeholder="you@company.com" autoComplete="email" required />}
        {mode === "login" && loginMethod === "phone" && <div className="space-y-1.5"><label className="block text-xs font-medium text-foreground" htmlFor="login-phone">Mobile number</label><div className="flex h-10 overflow-hidden rounded-[var(--radius-control)] border border-border bg-surface focus-within:border-focus focus-within:ring-2 focus-within:ring-focus/20"><span className="flex items-center border-r border-border px-3 text-sm text-foreground-secondary">🇮🇳 +91</span><input id="login-phone" type="tel" inputMode="numeric" autoComplete="tel-national" placeholder="98765 43210" className="min-w-0 flex-1 bg-transparent px-3 text-sm outline-none" required /></div></div>}
        {mode === "login" && loginMethod === "email" && <><div className="relative"><Input label="Password" type={showPassword ? "text" : "password"} placeholder="Enter your password" autoComplete="current-password" required /><button type="button" aria-label={showPassword ? "Hide password" : "Show password"} aria-pressed={showPassword} onClick={() => setShowPassword((v) => !v)} className="absolute right-3 top-[34px] rounded-sm text-xs font-medium text-foreground-secondary focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus">{showPassword ? "Hide" : "Show"}</button></div><div className="flex items-center justify-between gap-3"><Checkbox label="Remember me" checked={remember} onChange={(event) => setRemember(event.currentTarget.checked)} /><a href="/templates/forgot-password" className="text-xs font-medium text-primary hover:underline">Forgot password?</a></div></>}
        {(mode === "register" || mode === "reset" || mode === "invite") && <Input label="Create password" type="password" placeholder="At least 8 characters" autoComplete="new-password" minLength={8} required value={password} onChange={(event) => { setPassword(event.currentTarget.value); setPasswordError(""); }} />}
        {(mode === "otp" || mode === "mfa") && <VerificationCode value={code} onChange={(value) => { setCode(value); setVerificationError(false); }} error={verificationError} mode={mode} />}
        {mode === "reset" && <Input label="Confirm new password" type="password" placeholder="Re-enter your password" autoComplete="new-password" minLength={8} required value={confirmPassword} onChange={(event) => { setConfirmPassword(event.currentTarget.value); setPasswordError(""); }} error={passwordError} /> }
        {mode === "email" && <div className="rounded-lg border border-border bg-surface-muted p-3"><p className="text-xs font-medium">alex@company.com</p><p className="mt-1 text-xs text-foreground-secondary">Didn't receive the email? Check spam or request another link.</p><Button type="button" variant="link" size="sm" className="mt-2" onClick={() => setSubmitted(true)}>Resend verification email</Button></div>}
        <Button type="submit" className="w-full" disabled={(mode === "otp" || mode === "mfa") && !/^[0-9]{6}$/.test(code)}>{current.action}<ArrowRight aria-hidden="true" className="size-4" /></Button>
        {((mode === "login" && loginMethod === "email") || mode === "register") && <><div className="relative py-1 text-center"><span className="bg-surface px-2 text-xs text-foreground-tertiary">OR CONTINUE WITH</span><span className="absolute inset-x-0 top-1/2 -z-10 border-t border-border" /></div><Button type="button" variant="outline" className="w-full" onClick={() => setSocialNotice("Google sign-in is not connected in this preview.")}><UserCircle2 aria-hidden="true" className="size-4" /> Continue with Google</Button>{socialNotice && <p role="status" className="text-center text-xs text-foreground-secondary">{socialNotice}</p>}</>}
      </form>}
      <p className="mt-6 text-center text-xs text-foreground-tertiary">By continuing, you agree to the Terms and Privacy Policy.</p>
    </section>
  </div>;
}

export function LoginTemplate({ loginMethod = "email" }: { loginMethod?: AuthLoginMethod }) { return <AuthScreen mode="login" loginMethod={loginMethod} />; }
export function RegisterTemplate() { return <AuthScreen mode="register" />; }
export function OtpVerificationTemplate() { return <AuthScreen mode="otp" />; }
export function ForgotPasswordTemplate() { return <AuthScreen mode="forgot" />; }
export function ResetPasswordTemplate() { return <AuthScreen mode="reset" />; }
export function EmailVerificationTemplate() { return <AuthScreen mode="email" />; }
export function MfaChallengeTemplate() { return <AuthScreen mode="mfa" />; }
export function InviteAcceptanceTemplate() { return <AuthScreen mode="invite" />; }
