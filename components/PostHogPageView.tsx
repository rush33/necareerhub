"use client";

import { usePathname, useSearchParams } from "next/navigation";
import { usePostHog } from "posthog-js/react";
import { useEffect, Suspense, useRef } from "react";

function PostHogPageView() {
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const posthog = usePostHog();
  const lastCapturedUrlRef = useRef<string | null>(null);

  useEffect(() => {
    if (!pathname || !posthog) return;

    const query = searchParams.toString();
    let url = window.location.origin + pathname;

    if (query) url = `${url}?${query}`;

    if (lastCapturedUrlRef.current === url) return;
    lastCapturedUrlRef.current = url;

    const utmSource = searchParams.get("utm_source");
    const utmMedium = searchParams.get("utm_medium");
    const utmCampaign = searchParams.get("utm_campaign");
    const utmTerm = searchParams.get("utm_term");
    const utmContent = searchParams.get("utm_content");
    const gclid = searchParams.get("gclid");
    const fbclid = searchParams.get("fbclid");

    posthog.capture("$pageview", {
      $current_url: url,
      $pathname: pathname,
      $host: window.location.host,
      $referrer: document.referrer || undefined,
      utm_source: utmSource || undefined,
      utm_medium: utmMedium || undefined,
      utm_campaign: utmCampaign || undefined,
      utm_term: utmTerm || undefined,
      utm_content: utmContent || undefined,
      gclid: gclid || undefined,
      fbclid: fbclid || undefined,
      query,
    });
    if (utmSource || utmMedium || utmCampaign || gclid || fbclid) {
      posthog.register({
        utm_source: utmSource || undefined,
        utm_medium: utmMedium || undefined,
        utm_campaign: utmCampaign || undefined,
        utm_term: utmTerm || undefined,
        utm_content: utmContent || undefined,
        gclid: gclid || undefined,
        fbclid: fbclid || undefined,
      });
    }
  }, [pathname, searchParams, posthog]);

  return null;
}

export function SuspendedPostHogPageView() {
  return (
    <Suspense fallback={null}>
      <PostHogPageView />
    </Suspense>
  );
}
