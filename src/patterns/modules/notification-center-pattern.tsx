import { useState } from "react";
import { NotificationInbox } from "../../../packages/react/src/patterns";

type DemoNotification = {
  id: string;
  title: string;
  description: string;
  timestamp: string;
  unread: boolean;
};

const initialNotifications: DemoNotification[] = [
  { id: "N-03", title: "Your weekly report is ready", description: "Analytics · The latest workspace report is ready to review.", timestamp: "10 minutes ago", unread: true },
  { id: "N-02", title: "Maya mentioned you in a comment", description: "Project Atlas · Maya mentioned you in the launch checklist.", timestamp: "1 hour ago", unread: true },
  { id: "N-01", title: "Payment successfully received", description: "Billing · Your monthly subscription payment was received.", timestamp: "Yesterday", unread: false },
];

export function NotificationCenterPattern() {
  const [notifications, setNotifications] = useState(initialNotifications);

  const markRead = (notification: DemoNotification) => {
    setNotifications((items) => items.map((item) =>
      item.id === notification.id ? { ...item, unread: false } : item,
    ));
  };

  const markAllRead = (unreadItems: readonly DemoNotification[]) => {
    const unreadIds = new Set(unreadItems.map((item) => item.id));
    setNotifications((items) => items.map((item) =>
      unreadIds.has(item.id) ? { ...item, unread: false } : item,
    ));
  };

  return (
    <NotificationInbox
      items={notifications}
      onMarkRead={markRead}
      onMarkAllRead={markAllRead}
      emptyState="You're all caught up. New notifications will appear here."
      renderDescription={(item) => item.description}
    />
  );
}
