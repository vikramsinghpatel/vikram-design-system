import { useState } from "react";
import { Badge, Button } from "../../components/ui";
import { type SettingsSection, type SettingsValues, initialSettings } from "../support";

export function SettingsLayoutPattern() {
  const [section, setSection] = useState<SettingsSection>("profile");
  const [saved, setSaved] = useState(initialSettings);
  const [draft, setDraft] = useState(initialSettings);
  const [message, setMessage] = useState("");
  const isDirty = Object.keys(saved).some((key) => saved[key as keyof SettingsValues] !== draft[key as keyof SettingsValues]);
  const sections: { id: SettingsSection; label: string; description: string }[] = [
    { id: "profile", label: "Profile", description: "Manage your personal details and contact information." },
    { id: "workspace", label: "Workspace", description: "Update your workspace identity and regional preferences." },
    { id: "notifications", label: "Notifications", description: "Choose which product updates you receive." },
    { id: "security", label: "Security", description: "Review account security settings and sign-in guidance." },
  ];
  const current = sections.find((item) => item.id === section)!;
  const update = <K extends keyof SettingsValues>(key: K, value: SettingsValues[K]) => {
    setDraft((previous) => ({ ...previous, [key]: value }));
    setMessage("");
  };
  const save = () => {
    setSaved(draft);
    setMessage("Settings saved successfully.");
  };
  const cancel = () => {
    setDraft(saved);
    setMessage("Unsaved changes discarded.");
  };
  const changeSection = (next: SettingsSection) => {
    if (isDirty && !window.confirm("Discard unsaved changes before leaving this section?")) return;
    if (isDirty) setDraft(saved);
    setSection(next);
    setMessage("");
  };

  return <div className="space-y-4">
    <div className="grid gap-4 md:grid-cols-[180px_minmax(0,1fr)]">
      <nav aria-label="Settings sections" className="flex gap-1 overflow-x-auto md:flex-col md:overflow-visible">
        {sections.map((item) => <button key={item.id} type="button" aria-current={section === item.id ? "page" : undefined} onClick={() => changeSection(item.id)} className={`shrink-0 rounded-md px-3 py-2 text-left text-xs focus-visible:outline-2 focus-visible:outline-focus ${section === item.id ? "bg-surface-muted font-semibold text-foreground" : "text-foreground-secondary hover:bg-surface-muted"}`}>{item.label}</button>)}
      </nav>
      <section aria-labelledby="settings-section-title" className="min-w-0 rounded-lg border border-border p-4">
        <header className="border-b border-border pb-3">
          <h3 id="settings-section-title" className="text-sm font-semibold">{current.label}</h3>
          <p className="mt-1 text-xs text-foreground-secondary">{current.description}</p>
        </header>
        {section === "profile" && <div className="max-w-lg space-y-3 py-4">
          <label className="block space-y-1 text-xs font-medium">Full name<input value={draft.name} onChange={(event) => update("name", event.target.value)} className="h-9 w-full rounded-md border border-border bg-surface px-3 font-normal focus-visible:outline-2 focus-visible:outline-focus" /></label>
          <label className="block space-y-1 text-xs font-medium">Email address<input type="email" value={draft.email} onChange={(event) => update("email", event.target.value)} className="h-9 w-full rounded-md border border-border bg-surface px-3 font-normal focus-visible:outline-2 focus-visible:outline-focus" /></label>
        </div>}
        {section === "workspace" && <div className="max-w-lg space-y-3 py-4">
          <label className="block space-y-1 text-xs font-medium">Workspace name<input value={draft.workspace} onChange={(event) => update("workspace", event.target.value)} className="h-9 w-full rounded-md border border-border bg-surface px-3 font-normal focus-visible:outline-2 focus-visible:outline-focus" /></label>
          <label className="block space-y-1 text-xs font-medium">Timezone<select value={draft.timezone} onChange={(event) => update("timezone", event.target.value)} className="h-9 w-full rounded-md border border-border bg-surface px-3 font-normal focus-visible:outline-2 focus-visible:outline-focus"><option value="Asia/Kolkata">India Standard Time (UTC+05:30)</option><option value="Europe/London">London (UTC+00:00)</option><option value="America/New_York">Eastern Time</option></select></label>
        </div>}
        {section === "notifications" && <div className="divide-y divide-border py-2">
          <label className="flex items-center justify-between gap-3 py-3 text-xs"><span><span className="block font-medium">Product updates</span><span className="mt-1 block text-foreground-secondary">Feature announcements and product news.</span></span><input type="checkbox" checked={draft.productUpdates} onChange={(event) => update("productUpdates", event.currentTarget.checked)} className="size-4 accent-primary" /></label>
          <label className="flex items-center justify-between gap-3 py-3 text-xs"><span><span className="block font-medium">Weekly digest</span><span className="mt-1 block text-foreground-secondary">A weekly summary of workspace activity.</span></span><input type="checkbox" checked={draft.weeklyDigest} onChange={(event) => update("weeklyDigest", event.currentTarget.checked)} className="size-4 accent-primary" /></label>
        </div>}
        {section === "security" && <div className="space-y-3 py-4">
          <div className="rounded-md bg-surface-muted p-3"><p className="text-xs font-medium">Password</p><p className="mt-1 text-[11px] text-foreground-secondary">Use a unique password and enable multi-factor authentication where available.</p></div>
          <div className="rounded-md border border-border p-3"><p className="text-xs font-medium">Two-factor authentication</p><p className="mt-1 text-[11px] text-foreground-secondary">Security controls are informational in this frontend demo.</p><Badge>Not connected</Badge></div>
        </div>}
        <footer className="flex flex-wrap items-center justify-between gap-2 border-t border-border pt-3">
          <span className="text-[11px] text-foreground-secondary">{isDirty ? "You have unsaved changes." : "All changes saved."}</span>
          <div className="flex gap-2"><Button size="sm" variant="outline" onClick={cancel} disabled={!isDirty}>Cancel</Button><Button size="sm" onClick={save} disabled={!isDirty || section === "security"}>Save changes</Button></div>
        </footer>
      </section>
    </div>
    {message && <p role="status" className="rounded-md bg-surface-muted p-3 text-xs text-foreground-secondary">{message}</p>}
    <p className="text-[10px] text-foreground-tertiary">Demo only: settings are held in local component state. No account, workspace or security service is connected.</p>
  </div>;
}
