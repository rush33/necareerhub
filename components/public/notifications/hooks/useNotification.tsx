import type { Notification } from "@/types/notifications";

import { useCallback, useEffect, useMemo, useState } from "react";

import { createClient } from "@/lib/supabase/client";

export function useNotifications(userId: string) {
  const [notifications, setNotifications] = useState<Notification[]>([]);
  const [unreadCount, setUnreadCount] = useState(0);
  const [isLoading, setIsLoading] = useState(true);
  const supabase = useMemo(() => createClient(), []);

  const fetchNotifications = useCallback(async () => {
    const [list, unread] = await Promise.all([
      supabase
        .from("notifications")
        .select("*, job:jobs(title, slug, department:departments(image_url))")
        .eq("user_id", userId)
        .order("created_at", { ascending: false })
        .limit(20),
      supabase
        .from("notifications")
        .select("*", { count: "exact", head: true })
        .eq("user_id", userId)
        .eq("is_read", false),
    ]);

    setNotifications(list.data ?? []);
    setUnreadCount(unread.count ?? 0);
    setIsLoading(false);
  }, [userId, supabase]);

  const markSingleRead = useCallback(
    async (id: string) => {
      await supabase
        .from("notifications")
        .update({ is_read: true })
        .eq("id", id);
      setNotifications((prev) =>
        prev.map((n) => (n.id === id ? { ...n, is_read: true } : n)),
      );
      setUnreadCount((prev) => Math.max(prev - 1, 0));
    },
    [supabase],
  );

  const markAllAsRead = useCallback(async () => {
    if (unreadCount === 0) return;
    await supabase
      .from("notifications")
      .update({ is_read: true })
      .eq("user_id", userId)
      .eq("is_read", false);
    setNotifications((prev) => prev.map((n) => ({ ...n, is_read: true })));
    setUnreadCount(0);
  }, [supabase, userId, unreadCount]);

  useEffect(() => {
    if (!userId) return;
    fetchNotifications();

    // unique id per subscription instance to avoid name collision
    const channelId = `notifications:${userId}:${crypto.randomUUID()}`;

    const channel = supabase
      .channel(channelId)
      .on(
        "postgres_changes",
        { event: "INSERT", schema: "public", table: "notifications" },
        () => {
          fetchNotifications();
        },
      )
      .subscribe();

    return () => {
      supabase.removeChannel(channel);
    };
  }, [userId, supabase, fetchNotifications]);

  return {
    notifications,
    unreadCount,
    isLoading,
    markSingleRead,
    markAllAsRead,
  };
}
