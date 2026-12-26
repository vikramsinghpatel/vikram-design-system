import { useEffect, useState, type ComponentType } from "react";
import { Navigate, useParams, useSearchParams } from "react-router-dom";
import { Badge } from "../components/ui";
import { SourceCodePanel } from "../components/playground/SourceCodePanel";
import { getTemplateSource, type SourceFile } from "../lib/sourceCatalog";
import { templateGroups } from "../config/navigation";
import {
  LoginTemplate,
  RegisterTemplate,
  OtpVerificationTemplate,
  ForgotPasswordTemplate,
  ResetPasswordTemplate,
  EmailVerificationTemplate,
  MfaChallengeTemplate,
  InviteAcceptanceTemplate,
} from "./AuthenticationTemplates";
import { PortalTemplate } from "./PortalTemplate";
import { DashboardTemplate } from "./DashboardTemplate";
import { RecordsTemplate } from "./RecordsTemplate";
import { SettingsTemplate } from "./SettingsTemplate";
import type { AuthLoginMethod } from "./AuthenticationTemplates";

const previews: Record<string, { title: string; description: string; component: ComponentType<{ loginMethod?: AuthLoginMethod }> }> = {
  portal: { title: "Portal", description: "A public-facing portal with discovery, selection and activity views.", component: PortalTemplate },
  dashboard: { title: "Dashboard", description: "A responsive application shell with metrics and activity.", component: DashboardTemplate },
  records: { title: "Records workspace", description: "A searchable records page with selection, detail review and local create/edit interactions.", component: RecordsTemplate },
  settings: { title: "Settings workspace", description: "A complete settings page for profile, notifications, security and workspace preferences.", component: SettingsTemplate },
  login: { title: "Email sign in", description: "A complete sign-in experience for returning users.", component: LoginTemplate },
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
  const [searchParams, setSearchParams] = useSearchParams();
  const loginMethod: AuthLoginMethod = searchParams.get("method") === "phone" ? "phone" : "email";
  const [source, setSource] = useState<SourceFile | null>(null);
  useEffect(() => {
    let active = true;
    setSource(null);
    getTemplateSource(templateId).then((value) => { if (active) setSource(value); });
    return () => { active = false; };
  }, [templateId]);
  if (templateId === "mobile-login") return <Navigate to="/templates/login?method=phone" replace />;
  const template = templateGroups.flatMap((group) => group.items).find((item) => item.id === templateId);
  const preview = previews[templateId];
  if (!template || !preview) return <Navigate to="/templates/login" replace />;
  const Preview = preview.component;
  const category = templateGroups.find((group) => group.items.some((item) => item.id === templateId));
  const templateComponents: Record<string, string> = { portal: "PortalTemplate", dashboard: "DashboardTemplate", records: "RecordsTemplate", settings: "SettingsTemplate", login: "LoginTemplate", register: "RegisterTemplate", "otp-verification": "OtpVerificationTemplate", "forgot-password": "ForgotPasswordTemplate", "reset-password": "ResetPasswordTemplate", "email-verification": "EmailVerificationTemplate", "mfa-challenge": "MfaChallengeTemplate", "invite-acceptance": "InviteAcceptanceTemplate" };
  return <article className="space-y-6">
    <header className="border-b border-border pb-6"><p className="text-xs font-semibold uppercase tracking-wider text-foreground-tertiary">Templates / {category?.label}</p><h1 className="mt-2 text-3xl font-semibold tracking-tight">{preview.title}</h1><p className="mt-2 max-w-2xl text-sm leading-6 text-foreground-secondary">{preview.description}</p></header>
    <section className="space-y-3"><div className="flex flex-wrap items-center justify-between gap-2"><div><h2 className="text-sm font-semibold">Experience preview</h2><p className="mt-1 text-xs text-foreground-secondary">Explore the template and its interactions.</p></div><Badge tone="success">Interactive preview</Badge></div>{templateId === "login" && <div className="flex flex-wrap items-center gap-2" role="group" aria-label="Sign-in method"><span className="text-xs text-foreground-secondary">Sign-in method</span><button type="button" aria-pressed={loginMethod === "email"} onClick={() => { const value = new URLSearchParams(searchParams); value.set("method", "email"); setSearchParams(value, { replace: true }); }} className={`rounded-md border px-3 py-1.5 text-xs ${loginMethod === "email" ? "border-primary bg-primary/10 font-semibold text-foreground" : "border-border text-foreground-secondary"}`}>Email</button><button type="button" aria-pressed={loginMethod === "phone"} onClick={() => { const value = new URLSearchParams(searchParams); value.set("method", "phone"); setSearchParams(value, { replace: true }); }} className={`rounded-md border px-3 py-1.5 text-xs ${loginMethod === "phone" ? "border-primary bg-primary/10 font-semibold text-foreground" : "border-border text-foreground-secondary"}`}>Phone</button></div>}<div className="overflow-hidden rounded-xl border border-border bg-background"><Preview {...(templateId === "login" ? { loginMethod } : {})} /></div></section>

    {source && <section className="space-y-3"><div><h2 className="text-xl font-semibold tracking-tight">Build from this template</h2><p className="mt-1 text-sm leading-6 text-foreground-secondary">The selected template implementation and usage are shown below. UI components from this library are assumed to be available in your project. Connect authentication, validation and API calls to your own services.</p></div><SourceCodePanel title={preview.title + " template"} filename={source.path} source={source.content} usage={`<${templateComponents[templateId]} />`} usageFilename="Usage.tsx" /></section>}
  </article>;
}
