import type { Notification } from "@/types/notifications";

import { NOTIFICATION_TITLE } from "@/lib/constants/notificationTitle";
import { getLabelFromValue, timeAgo } from "@/utils/helpers";

export default function NotificationContent({ item }: { item: Notification }) {
  return (
    <div className="flex flex-col gap-0.5 min-w-0">
      {item.job?.title && (
        <p className="text-xs md:text-sm font-medium text-foreground leading-snug line-clamp-2">
          {getLabelFromValue(NOTIFICATION_TITLE, item.type)}
          <span className="text-default-500 leading-snug">
            {" "}
            {item.job.title}
          </span>
        </p>
      )}

      {item.message && (
        <p className="text-xs md:text-sm text-default-400 leading-snug line-clamp-2">
          {item.message}
        </p>
      )}

      {item.created_at && (
        <p className="text-[11px] text-default-300 mt-0.5">
          {timeAgo(item.created_at)}
        </p>
      )}
    </div>
  );
}
