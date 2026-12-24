import { useState, type ComponentType } from "react";
import { Navigate, useParams } from "react-router-dom";
import { Badge } from "../components/ui";
import { templateGroups } from "../config/navigation";
import {
  LoginTemplate,
  MobileLoginTemplate,
  RegisterTemplate,
  OtpVerificationTemplate,
  ForgotPasswordTemplate,
  ResetPasswordTemplate,
  EmailVerificationTemplate,
  MfaChallengeTemplate,
  InviteAcceptanceTemplate,
} from "./AuthenticationTemplates";

const previews: Record<string, { title: string; description: string; component: ComponentType }> = {
  login: { title: "Email sign in", description: "A complete sign-in experience for returning users.", component: LoginTemplate },
  "mobile-login": { title: "Mobile number sign in", description: "A complete phone-based sign-in experience with one-time verification.", component: MobileLoginTemplate },
  register: { title: "Registration", description: "A complete account creation experience with identity and password fields.", component: RegisterTemplate },
  "otp-verification": { title: "OTP verification", description: "A full verification step for a one-time code delivered to a trusted channel.", component: OtpVerificationTemplate },
  "forgot-password": { title: "Forgot password", description: "A complete account recovery request experience.", component: ForgotPasswordTemplate },
  "reset-password": { title: "Reset password", description: "A complete secure new-password experience with confirmation.", component: ResetPasswordTemplate },
  "email-verification": { title: "Email verification", description: "A complete post-registration email confirmation experience.", component: EmailVerificationTemplate },
  "mfa-challenge": { title: "MFA challenge", description: "A complete second-factor verification experience for an existing account.", component: MfaChallengeTemplate },
  "invite-acceptance": { title: "Invite acceptance", description: "A complete invitation acceptance experience for joining a workspace.", component: InviteAcceptanceTemplate },
};

export function TemplatesPage() {
  const { templateId = "login" } = useParams();
  const template = templateGroups.flatMap((group) => group.items).find((item) => item.id === templateId);
  const preview = previews[templateId];
  if (!template || !preview) return <Navigate to="/templates/login" replace />;
  const Preview = preview.component;
  const category = templateGroups.find((group) => group.items.some((item) => item.id === templateId));
  return <article className="space-y-6">
    <header className="border-b border-border pb-6"><p className="text-[10px] font-semibold uppercase tracking-wider text-foreground-tertiary">Templates / {category?.label}</p><h1 className="mt-2 text-3xl font-semibold tracking-tight">{preview.title}</h1><p className="mt-2 max-w-2xl text-sm leading-6 text-foreground-secondary">{preview.description}</p></header>
    <section className="space-y-3"><div className="flex flex-wrap items-center justify-between gap-2"><div><h2 className="text-sm font-semibold">Full-screen experience preview</h2><p className="mt-1 text-xs text-foreground-secondary">Explore the complete authentication experience and its interactions.</p></div><Badge tone="success">Interactive preview</Badge></div><div className="overflow-hidden rounded-xl border border-border bg-background"><Preview /></div></section>
  </article>;
}
