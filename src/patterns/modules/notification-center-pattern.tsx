import { useState } from "react";
import { Button } from "../../components/ui";

export function NotificationCenterPattern() {
  const [notifications, setNotifications] = useState([
    { id: 1, title: "Your weekly report is ready", detail: "Analytics · 10 minutes ago", unread: true },
    { id: 2, title: "Maya mentioned you in a comment", detail: "Project Atlas · 1 hour ago", unread: true },
    { id: 3, title: "Payment successfully received", detail: "Billing · Yesterday", unread: false },
  ]);
  const unreadCount = notifications.filter((item) => item.unread).length;
  return <div className="overflow-hidden rounded-lg border border-border"><div className="flex flex-wrap items-center justify-between gap-2 border-b border-border px-3 py-3"><div><h3 className="text-xs font-semibold">Recent notifications</h3><p className="mt-0.5 text-[11px] text-foreground-secondary">{unreadCount} unread</p></div><Button size="sm" variant="outline" disabled={!unreadCount} onClick={() => setNotifications((items) => items.map((item) => ({ ...item, unread: false })))}>Mark all as read</Button></div>
    <ul className="divide-y divide-border">{notifications.map((item) => <li key={item.id} className={"flex gap-3 px-3 py-3 " + (item.unread ? "bg-primary/[0.035]" : "")}><span aria-hidden="true" className={"material-symbols-rounded mt-0.5 text-lg " + (item.unread ? "text-primary" : "text-foreground-tertiary")}>notifications</span><div className="min-w-0 flex-1"><p className="text-xs font-medium">{item.title}</p><p className="mt-1 text-[11px] text-foreground-secondary">{item.detail}</p></div>{item.unread && <button type="button" onClick={() => setNotifications((items) => items.map((entry) => entry.id === item.id ? { ...entry, unread: false } : entry))} aria-label={"Mark " + item.title + " as read"} className="shrink-0 text-[11px] font-medium text-primary hover:underline">Mark read</button>}</li>)}</ul>
  </div>;
}
