import { CheckCircle2, CreditCard, Pencil, UserPlus } from "lucide-react";
import { Badge } from "../../components/ui";

export function ActivityFeed() {
  const entries = [
    { icon: UserPlus, title: "Maya joined the workspace", detail: "Team · 10 minutes ago" },
    { icon: Pencil, title: "Project brief was updated", detail: "Website redesign · 1 hour ago" },
    { icon: CheckCircle2, title: "Homepage review completed", detail: "Website redesign · Yesterday" },
    { icon: CreditCard, title: "Invoice #INV-2048 was paid", detail: "Billing · Yesterday" },
  ];
  return <ol className="space-y-4">{entries.map((entry, index) => {
    const Icon = entry.icon;
    return <li key={entry.title} className="flex gap-3"><span className="flex size-8 shrink-0 items-center justify-center rounded-full bg-surface-muted"><Icon aria-hidden="true" className="size-4 text-foreground-secondary" /></span><div className="min-w-0 flex-1"><p className="text-xs font-medium">{entry.title}</p><p className="mt-1 text-[11px] text-foreground-secondary">{entry.detail}</p></div>{index === 0 && <Badge tone="info">New</Badge>}</li>;
  })}</ol>;
}
