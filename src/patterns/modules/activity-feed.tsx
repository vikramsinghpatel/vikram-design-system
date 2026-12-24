import { Badge } from "../../components/ui";

export function ActivityFeed() {
  const entries = [{icon:"person_add",title:"Maya joined the workspace",detail:"Team · 10 minutes ago"},{icon:"edit",title:"Project brief was updated",detail:"Website redesign · 1 hour ago"},{icon:"task_alt",title:"Homepage review completed",detail:"Website redesign · Yesterday"},{icon:"payments",title:"Invoice #INV-2048 was paid",detail:"Billing · Yesterday"}];
  return <ol className="space-y-4">{entries.map((entry, index) => <li key={`${entry.title}-${index}`} className="flex gap-3"><span className="flex size-8 shrink-0 items-center justify-center rounded-full bg-surface-muted"><span className="material-symbols-rounded text-base text-foreground-secondary">{entry.icon}</span></span><div className="min-w-0 flex-1"><p className="text-xs font-medium">{entry.title}</p><p className="mt-1 text-[11px] text-foreground-secondary">{entry.detail}</p></div>{index === 0 && <Badge tone="info">New</Badge>}</li>)}</ol>;
}
