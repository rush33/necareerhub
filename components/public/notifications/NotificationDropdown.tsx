"use client";

import type { Notification } from "@/types/notifications";

import { BellAlertIcon } from "@heroicons/react/24/solid";
import { CheckIcon } from "@heroicons/react/24/outline";
import { Button } from "@heroui/button";
import { Chip } from "@heroui/chip";
import { Popover, PopoverContent, PopoverTrigger } from "@heroui/popover";
import { ScrollShadow } from "@heroui/scroll-shadow";
import { useState } from "react";

import { NotificationRow } from "./NotificationRow";

type Props = {
  notifications: Notification[];
  unreadCount: number;
  isLoading: boolean;
  markSingleRead: (id: string) => Promise<void>;
  markAllAsRead: () => Promise<void>;
};

export function NotificationDropdown({
  notifications,
  unreadCount,
  isLoading,
  markSingleRead,
  markAllAsRead,
}: Props) {
  const [isOpen, setIsOpen] = useState(false);
  const unread = notifications.filter((n) => !n.is_read);
  const read = notifications.filter((n) => n.is_read);

  return (
    <Popover
      isOpen={isOpen}
      offset={12}
      placement="bottom-end"
      onOpenChange={setIsOpen}
    >
      <PopoverTrigger>
        <Button
          isIconOnly
          aria-label="Notifications"
          className="relative overflow-visible text-default-500"
          radius="full"
          size="sm"
          variant="light"
        >
          <BellAlertIcon className="h-6 w-6" />
          {unreadCount > 0 && (
            <span className="absolute -top-0.5 -right-0.5 flex min-h-[18px] min-w-[18px] items-center justify-center rounded-full bg-danger text-[10px] font-bold text-white leading-none ring-2 ring-background">
              {unreadCount > 99 ? "99+" : unreadCount}
            </span>
          )}
        </Button>
      </PopoverTrigger>

      <PopoverContent className="p-0 w-[360px] overflow-hidden rounded-2xl border border-default-200/60 shadow-2xl bg-content1">
        <Header unreadCount={unreadCount} onMarkAll={markAllAsRead} />

        <ScrollShadow hideScrollBar className="max-h-[420px]">
          {isLoading ? (
            <LoadingState />
          ) : (
            <>
              {unread.length > 0 && (
                <Section label="New">
                  {unread.map((item) => (
                    <NotificationRow
                      key={item.id}
                      isUnread
                      item={item}
                      onClose={() => setIsOpen(false)}
                      onPress={() => markSingleRead(item.id)}
                    />
                  ))}
                </Section>
              )}

              {read.length > 0 && (
                <Section label="Earlier">
                  {read.map((item) => (
                    <NotificationRow
                      key={item.id}
                      isUnread={false}
                      item={item}
                      onClose={() => setIsOpen(false)}
                    />
                  ))}
                </Section>
              )}

              {notifications.length === 0 && <EmptyState />}
            </>
          )}
        </ScrollShadow>
      </PopoverContent>
    </Popover>
  );
}

// Internal sub-components

function Header({
  unreadCount,
  onMarkAll,
}: {
  unreadCount: number;
  onMarkAll: () => void;
}) {
  return (
    <div className="flex items-center justify-between py-2 border-b border-default-100 w-full pr-2 pl-4">
      <div className="flex items-center gap-2">
        <span className="text-sm font-semibold tracking-tight">
          Notifications
        </span>
        {unreadCount > 0 && (
          <Chip
            classNames={{
              base: "h-5 min-w-5 px-1.5",
              content: "text-[10px] font-bold p-0",
            }}
            color="danger"
            size="sm"
            variant="flat"
          >
            {unreadCount}
          </Chip>
        )}
      </div>
      <Button
        className="text-xs text-default-400 hover:text-foreground h-7 px-2"
        size="sm"
        startContent={<CheckIcon className="h-3.5 w-3.5" />}
        variant="light"
        onPress={onMarkAll}
      >
        Mark all read
      </Button>
    </div>
  );
}

function Section({
  label,
  children,
}: {
  label: string;
  children: React.ReactNode;
}) {
  return (
    <>
      <p className="px-4 pt-3 pb-1 text-[10px] font-semibold uppercase tracking-widest text-default-400">
        {label}
      </p>
      {children}
    </>
  );
}

function EmptyState() {
  return (
    <div className="flex flex-col items-center justify-center gap-2 py-12 text-default-300">
      <BellAlertIcon className="h-8 w-8" />
      <p className="text-sm">No notification</p>
    </div>
  );
}

function LoadingState() {
  return (
    <div className="flex flex-col gap-3 p-4">
      {[...Array(3)].map((_, i) => (
        <div key={i} className="flex gap-3 animate-pulse">
          <div className="h-9 w-9 rounded-full bg-default-200 shrink-0" />
          <div className="flex-1 space-y-2 py-1">
            <div className="h-3 bg-default-200 rounded w-3/4" />
            <div className="h-3 bg-default-200 rounded w-1/2" />
          </div>
        </div>
      ))}
    </div>
  );
}
