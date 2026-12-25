import { useState, type FormEvent, type ReactNode } from "react";
import { Bell, Building2, LayoutDashboard, LockKeyhole, Settings, UserRound, Users } from "lucide-react";
import { ApplicationShell } from "../components/ui/layout/ApplicationShell";
import { PageLayout } from "../components/ui/layout/PageLayout";
import { Button } from "../components/ui/actions/Button";
import { Input, Select } from "../components/ui/forms/FormControls";

type SettingsSection = "profile" | "notifications" | "security" | "workspace";

const sections: { id: SettingsSection; label: string; description: string; icon: ReactNode }[] = [
  { id: "profile", label: "Profile", description: "Your personal details and locale.", icon: <UserRound size={17} /> },
  { id: "notifications", label: "Notifications", description: "Choose which updates you receive.", icon: <Bell size={17} /> },
  { id: "security", label: "Security", description: "Review sign-in and active sessions.", icon: <LockKeyhole size={17} /> },
  { id: "workspace", label: "Workspace", description: "Manage shared workspace details.", icon: <Building2 size={17} /> },
];

/** Frontend-only settings template. Connect saves, security actions and preferences to consumer-owned services. */
export function SettingsTemplate() {
  const [section, setSection] = useState<SettingsSection>("profile");
  const [name, setName] = useState("Vikram Singh");
  const [email, setEmail] = useState("vikram@example.com");
  const [timezone, setTimezone] = useState("Asia/Kolkata");
  const [weeklyDigest, setWeeklyDigest] = useState(true);
  const [productUpdates, setProductUpdates] = useState(false);
  const [workspaceName, setWorkspaceName] = useState("Northstar Studio");
  const [workspaceDomain, setWorkspaceDomain] = useState("northstar.example");
  const [notice, setNotice] = useState("");

  const save = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setNotice("Settings saved in this preview.");
  };

  const navigation = [{ items: [
    { id: "overview", label: "Overview", href: "#overview", icon: <LayoutDashboard size={18} /> },
    { id: "team", label: "Team", href: "#team", icon: <Users size={18} /> },
    { id: "settings", label: "Settings", href: "#settings", current: true, icon: <Settings size={18} /> },
  ] }];

  const sectionContent = () => {
    if (section === "profile") return <form onSubmit={save} className="space-y-5">
      <div><h2 className="text-base font-semibold">Personal profile</h2><p className="mt-1 text-sm text-foreground-secondary">Update the details associated with your account.</p></div>
      <div className="grid gap-4 sm:grid-cols-2"><Input label="Full name" value={name} onChange={(event) => setName(event.currentTarget.value)} required /><Input label="Email address" type="email" value={email} onChange={(event) => setEmail(event.currentTarget.value)} required /></div>
      <div className="max-w-sm"><Select label="Time zone" value={timezone} onChange={(event) => setTimezone(event.target.value)} options={[{ label: "India Standard Time (UTC+05:30)", value: "Asia/Kolkata" }, { label: "Coordinated Universal Time (UTC)", value: "UTC" }, { label: "Eastern Time (UTC−05:00)", value: "America/New_York" }]} /></div>
      <div className="flex justify-end border-t border-border pt-4"><Button type="submit">Save changes</Button></div>
    </form>;

    if (section === "notifications") return <form onSubmit={save} className="space-y-5">
      <div><h2 className="text-base font-semibold">Email notifications</h2><p className="mt-1 text-sm text-foreground-secondary">Choose the product updates sent to your inbox.</p></div>
      <label className="flex items-start gap-3 rounded-lg border border-border p-4"><input type="checkbox" checked={weeklyDigest} onChange={(event) => setWeeklyDigest(event.currentTarget.checked)} className="mt-1 size-4 accent-[var(--vds-color-primary)]" /><span><span className="block text-sm font-medium">Weekly activity summary</span><span className="mt-1 block text-xs leading-5 text-foreground-secondary">A weekly overview of activity in your workspace.</span></span></label>
      <label className="flex items-start gap-3 rounded-lg border border-border p-4"><input type="checkbox" checked={productUpdates} onChange={(event) => setProductUpdates(event.currentTarget.checked)} className="mt-1 size-4 accent-[var(--vds-color-primary)]" /><span><span className="block text-sm font-medium">Product updates</span><span className="mt-1 block text-xs leading-5 text-foreground-secondary">Occasional updates about new capabilities and improvements.</span></span></label>
      <div className="flex justify-end border-t border-border pt-4"><Button type="submit">Save preferences</Button></div>
    </form>;

    if (section === "security") return <section className="space-y-5">
      <div><h2 className="text-base font-semibold">Security</h2><p className="mt-1 text-sm text-foreground-secondary">Review the security controls available to this account.</p></div>
      <div className="flex flex-col gap-3 rounded-lg border border-border p-4 sm:flex-row sm:items-center sm:justify-between"><div><p className="text-sm font-medium">Two-factor authentication</p><p className="mt-1 text-xs text-foreground-secondary">Add another verification step to sign-in.</p></div><span className="rounded-full bg-surface-muted px-3 py-1 text-xs">Not configured</span></div>
      <div className="rounded-lg border border-border p-4"><h3 className="text-sm font-medium">Active sessions</h3><div className="mt-3 flex flex-wrap items-center justify-between gap-3 text-sm"><span>Chrome · macOS · Current session</span><span className="text-xs text-foreground-secondary">Jaipur, India</span></div><div className="mt-3 border-t border-border pt-3 text-xs text-foreground-secondary">Session revocation must be connected to your authentication provider.</div></div>
    </section>;

    return <form onSubmit={save} className="space-y-5">
      <div><h2 className="text-base font-semibold">Workspace details</h2><p className="mt-1 text-sm text-foreground-secondary">Manage the shared identity of this workspace.</p></div>
      <div className="grid gap-4 sm:grid-cols-2"><Input label="Workspace name" value={workspaceName} onChange={(event) => setWorkspaceName(event.currentTarget.value)} required /><Input label="Workspace domain" value={workspaceDomain} onChange={(event) => setWorkspaceDomain(event.currentTarget.value)} required /></div>
      <div className="flex justify-end border-t border-border pt-4"><Button type="submit">Save workspace</Button></div>
    </form>;
  };

  return (
    <ApplicationShell brand={<span className="font-semibold">Workspace</span>} variant="sidebar" navigation={navigation}>
      <PageLayout
        title="Settings"
        description="Manage your account and workspace preferences."
        width="wide"
        aside={<nav aria-label="Settings sections" className="space-y-1 rounded-xl border border-border bg-surface p-2">
          {sections.map((item) => <button key={item.id} type="button" aria-current={section === item.id ? "page" : undefined} onClick={() => { setSection(item.id); setNotice(""); }} className={`flex min-h-11 w-full items-center gap-3 rounded-lg px-3 text-left text-sm transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus ${section === item.id ? "bg-surface-muted font-semibold text-foreground" : "text-foreground-secondary hover:bg-surface-muted hover:text-foreground"}`}>
            <span aria-hidden="true">{item.icon}</span><span>{item.label}</span>
          </button>)}
        </nav>}
      >
        <div className="rounded-xl border border-border bg-surface p-5 sm:p-6">
          {notice && <p role="status" className="mb-4 text-sm text-foreground-secondary">{notice}</p>}
          {sectionContent()}
        </div>
      </PageLayout>
    </ApplicationShell>
  );
}
