"use client";

import { useEffect, useMemo, useRef } from "react";
import { usePostHog } from "posthog-js/react";

import { createClient } from "@/lib/supabase/client";

function identifyUser(
  posthog: ReturnType<typeof usePostHog>,
  user: {
    id: string;
    email?: string | null;
    phone?: string | null;
    app_metadata?: Record<string, unknown>;
    user_metadata?: Record<string, unknown>;
    created_at?: string;
    last_sign_in_at?: string | null;
  },
) {
  posthog.identify(user.id, {
    email: user.email ?? undefined,
    phone: user.phone ?? undefined,
    role:
      typeof user.app_metadata?.role === "string"
        ? user.app_metadata.role
        : undefined,
    provider:
      typeof user.app_metadata?.provider === "string"
        ? user.app_metadata.provider
        : undefined,
    full_name:
      typeof user.user_metadata?.full_name === "string"
        ? user.user_metadata.full_name
        : undefined,
    created_at: user.created_at,
    last_sign_in_at: user.last_sign_in_at ?? undefined,
  });
}

export function PostHogAuthSync() {
  const posthog = usePostHog();
  const supabase = useMemo(() => createClient(), []);
  const lastIdentifiedUserIdRef = useRef<string | null>(null);

  useEffect(() => {
    if (!posthog) return;

    let mounted = true;

    const syncFromCurrentSession = async () => {
      const {
        data: { session },
      } = await supabase.auth.getSession();

      if (!mounted) return;

      const user = session?.user;

      if (user) {
        identifyUser(posthog, user);
        lastIdentifiedUserIdRef.current = user.id;
      }
    };

    void syncFromCurrentSession();

    const {
      data: { subscription },
    } = supabase.auth.onAuthStateChange((event, session) => {
      const user = session?.user;

      if (event === "SIGNED_IN" && user) {
        identifyUser(posthog, user);
        if (lastIdentifiedUserIdRef.current !== user.id) {
          posthog.capture("auth_signed_in", {
            method: user.app_metadata?.provider,
          });
        }
        lastIdentifiedUserIdRef.current = user.id;

        return;
      }

      if (event === "SIGNED_OUT") {
        posthog.capture("auth_signed_out");
        posthog.reset();
        lastIdentifiedUserIdRef.current = null;

        return;
      }

      if (event === "USER_UPDATED" && user) {
        identifyUser(posthog, user);
      }
    });

    return () => {
      mounted = false;
      subscription.unsubscribe();
    };
  }, [posthog, supabase]);

  return null;
}
