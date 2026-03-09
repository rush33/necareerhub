import type { Notification } from "@/types/notifications";

import Image from "next/image";
import NextLink from "next/link";

import NotificationContent from "./NotificationContent";

type Props = {
  item: Notification;
  isUnread: boolean;
  onPress?: () => void;
  onClose?: () => void;
};

export function NotificationRow({ item, isUnread, onPress, onClose }: Props) {
  return (
    <NextLink
      className={[
        "flex items-start gap-3 px-4 py-3 transition-colors outline-none",
        "hover:bg-default-100/60 focus-visible:bg-default-100/60",
        isUnread ? "bg-primary-50/30 dark:bg-primary-900/10" : "opacity-70",
      ].join(" ")}
      href={item.job?.slug ? `/job/${item.job.slug}` : "#"}
      onClick={() => {
        onPress?.();
        onClose?.();
      }}
    >
      <div className="relative mt-0.5 shrink-0">
        {isUnread && (
          <span className="absolute -left-2.5 top-1/2 -translate-y-1/2 h-3 w-0.5 rounded-full bg-primary" />
        )}
        {item.job?.department?.image_url ? (
          <Image
            alt={item.job.title ?? "avatar"}
            className="rounded-full shrink-0 object-cover"
            height={36}
            priority={isUnread}
            quality={60}
            sizes="36px"
            src={item.job.department.image_url}
            style={{ height: "auto" }}
            width={36}
          />
        ) : (
          <div className="h-9 w-9 rounded-full bg-default-200 flex items-center justify-center text-sm text-default-500">
            {item.job?.title?.[0] ?? "?"}
          </div>
        )}
      </div>

      <div className="min-w-0 flex-1">
        <NotificationContent item={item} />
      </div>

      {isUnread && (
        <span className="mt-1.5 h-2 w-2 shrink-0 rounded-full bg-primary" />
      )}
    </NextLink>
  );
}
