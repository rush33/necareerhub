import type { ReactNode } from "react";

import Script from "next/script";

import PublicShell from "./PublicShell";

export default function PublicLayout({ children }: { children: ReactNode }) {
  return (
    <>
      <Script
        defer
        crossOrigin="anonymous"
        data-cf-beacon={`{"token": "${process.env.NEXT_PUBLIC_CLOUDFLARE_ANALYTICS_TOKEN}"}`}
        src="https://static.cloudflareinsights.com/beacon.min.js"
        strategy="lazyOnload"
        type="module"
      />
      <PublicShell>{children}</PublicShell>
    </>
  );
}
