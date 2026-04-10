"use client";

import posthog from "posthog-js";
import { PostHogProvider as PHProvider } from "posthog-js/react";
import { useEffect } from "react";

export function PostHogProvider({ children }: { children: React.ReactNode }) {
  useEffect(() => {
    const key = process.env.NEXT_PUBLIC_POSTHOG_KEY;

    if (!key) return;

    posthog.init(key, {
      // Use first-party ingestion endpoint (proxied via Next.js rewrites).
      api_host: "/ingest",
      ui_host:
        process.env.NEXT_PUBLIC_POSTHOG_UI_HOST || "https://eu.posthog.com",
      capture_pageview: false,
      capture_pageleave: true,
      autocapture: true,
      capture_performance: true,
      person_profiles: "identified_only",
      persistence: "localStorage+cookie",
    });
  }, []);

  return <PHProvider client={posthog}>{children}</PHProvider>;
}
