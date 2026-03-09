"use client";

import { useNotifications } from "./hooks/useNotification";
import { NotificationDropdown } from "./NotificationDropdown";

export function NotificationsProvider({ userId }: { userId: string }) {
  const notificationProps = useNotifications(userId);

  return <NotificationDropdown {...notificationProps} />;
}
