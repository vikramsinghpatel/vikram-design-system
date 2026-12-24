import { useState } from "react";
import { Button, Switch } from "../../components/ui";

export function PreferenceControlsPattern() {
  const [productUpdates, setProductUpdates] = useState(true);
  const [weeklyDigest, setWeeklyDigest] = useState(false);
  const [profilePublic, setProfilePublic] = useState(false);
  const [twoFactor, setTwoFactor] = useState(true);
  const [showSummary, setShowSummary] = useState(true);
  return <div className="space-y-5">
    <section aria-labelledby="notification-settings"><h3 id="notification-settings" className="text-xs font-semibold">Notifications</h3><div className="mt-3 space-y-4"><Switch checked={productUpdates} onChange={setProductUpdates} label="Product updates" description="New features and important announcements." /><Switch checked={weeklyDigest} onChange={setWeeklyDigest} label="Weekly digest" description="A weekly summary of workspace activity." /></div></section>
    <div className="border-t border-border" />
    <section aria-labelledby="privacy-settings"><h3 id="privacy-settings" className="text-xs font-semibold">Privacy & security</h3><div className="mt-3 space-y-4"><Switch checked={profilePublic} onChange={setProfilePublic} label="Public profile" description="Allow other workspace members to view your profile." /><Switch checked={twoFactor} onChange={setTwoFactor} label="Two-step verification" description="Add another layer of sign-in protection." /></div></section>
    <div className="flex justify-end border-t border-border pt-4"><Button size="sm" onClick={() => setShowSummary((value) => !value)}>{showSummary ? "Hide" : "Show"} preference summary</Button></div>
    {showSummary && <p role="status" className="rounded-lg bg-surface-muted p-3 text-[11px] leading-5 text-foreground-secondary">Updates: {productUpdates ? "On" : "Off"} · Weekly digest: {weeklyDigest ? "On" : "Off"} · Public profile: {profilePublic ? "On" : "Off"} · 2-step verification: {twoFactor ? "On" : "Off"}</p>}
  </div>;
}
