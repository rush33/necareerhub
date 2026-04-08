import type { Notification } from "@/types/notifications";

import NextLink from "next/link";

import NotificationContent from "./NotificationContent";

type Props = {
  item: Notification;
  isUnread: boolean;
  onPress?: () => void;
  onClose?: () => void;
};

export function NotificationRow({ item, isUnread, onPress, onClose }: Props) {
  const imageUrl = item.job?.department?.image_url
    ? `${item.job.department.image_url}?width=72&quality=35`
    : null;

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

        {imageUrl ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img
            alt={item.job?.title ?? "avatar"}
            className="h-9 w-9 rounded-full object-cover shrink-0"
            decoding="async"
            height={12}
            loading={isUnread ? "eager" : "lazy"}
            src={imageUrl}
            width={12}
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
