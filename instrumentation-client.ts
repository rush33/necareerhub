// This file configures the initialization of Sentry on the client.
// The added config here will be used whenever a users loads a page in their browser.
// https://docs.sentry.io/platforms/javascript/guides/nextjs/

import * as Sentry from "@sentry/nextjs";
// import posthog from "posthog-js";

// posthog.init(process.env.NEXT_PUBLIC_POSTHOG_KEY!, {
//   api_host: process.env.NEXT_PUBLIC_POSTHOG_HOST,
//   defaults: "2026-01-30",
// });

Sentry.init({
  dsn: "https://03227eb58a50d1303cf7bb9511bf8785@o4511032526766080.ingest.de.sentry.io/4511032527224912",

  // Define how likely traces are sampled. Adjust this value in production, or use tracesSampler for greater control.
  tracesSampleRate: 1,
  // Enable logs to be sent to Sentry
  enableLogs: true,

  // Enable sending user PII (Personally Identifiable Information)
  // https://docs.sentry.io/platforms/javascript/guides/nextjs/configuration/options/#sendDefaultPii
  sendDefaultPii: true,
  environment: process.env.NODE_ENV,
  enabled: process.env.NODE_ENV === "production",
  ignoreErrors: [
    "undefined is not an object (evaluating 'window.webkit.messageHandlers')",
    "Can't find variable: window.webkit",
    "WebKitMutationObserver is not defined",
    "MyAppGetLink is not defined",
  ],
});

export const onRouterTransitionStart = Sentry.captureRouterTransitionStart;
