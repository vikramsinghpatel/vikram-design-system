import { useEffect, useState, type FormEvent } from "react";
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
  const submit = (event: FormEvent<HTMLFormElement>) => { event.preventDefault(); setSubmitted(true); };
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
        {(mode === "otp" || mode === "mfa") && <div className="space-y-2"><label className="block text-xs font-medium text-foreground" htmlFor="verification-code">6-digit verification code</label><div className="relative rounded-lg focus-within:ring-2 focus-within:ring-focus/20" role="group" aria-label="Verification code"><input id="verification-code" type="text" inputMode="numeric" autoComplete="one-time-code" pattern="[0-9]*" maxLength={6} value={code} onChange={(event) => setCode(event.currentTarget.value.replace(/\D/g, "").slice(0, 6))} aria-label="Enter six digit verification code" className="absolute inset-0 z-10 h-full w-full cursor-text opacity-0 outline-none focus:outline-none focus-visible:outline-none ring-0 focus:ring-0 focus-visible:ring-0" required /><div aria-hidden="true" className="pointer-events-none grid grid-cols-6 gap-2">{Array.from({ length: 6 }, (_, index) => <span key={index} className={"flex h-12 items-center justify-center rounded-lg border bg-surface text-lg font-semibold tabular-nums transition-colors " + (code[index] ? "border-primary text-foreground" : "border-border text-foreground-tertiary")}>{code[index] || ""}</span>)}</div></div><p className="text-[11px] text-foreground-secondary">Paste the full code or use the code suggested by your phone.</p></div>}
        {mode === "reset" && <Input label="Confirm new password" type="password" placeholder="Re-enter your password" autoComplete="new-password" required />}
        {mode === "email" && <div className="rounded-lg border border-border bg-surface-muted p-3"><p className="text-xs font-medium">alex@company.com</p><p className="mt-1 text-[11px] text-foreground-secondary">Didn't receive the email? Check spam or request another link.</p><Button type="button" variant="link" size="sm" className="mt-2" onClick={() => setSubmitted(true)}>Resend verification email</Button></div>}
        <Button type="submit" className="w-full" disabled={(mode === "otp" || mode === "mfa") && code.length !== 6}>{current.action}<span className="material-symbols-rounded text-base">arrow_forward</span></Button>
        {(mode === "login" || mode === "mobile" || mode === "register") && <><div className="relative py-1 text-center"><span className="bg-surface px-2 text-[10px] text-foreground-tertiary">OR CONTINUE WITH</span><span className="absolute inset-x-0 top-1/2 -z-10 border-t border-border" /></div><Button type="button" variant="outline" className="w-full"><span className="material-symbols-rounded text-base">account_circle</span> Continue with Google</Button></>}
      </form>}
      <p className="mt-6 text-center text-[11px] text-foreground-tertiary">By continuing, you agree to the Terms and Privacy Policy.</p>
    </section>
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
