import "@/styles/globals.css";
import clsx from "clsx";
import { Metadata } from "next";
import { Analytics } from "@vercel/analytics/next";
import { SpeedInsights } from "@vercel/speed-insights/next";
import { GoogleAnalytics } from "@next/third-parties/google";

import { fontSans } from "@/config/fonts";
import { siteConfig } from "@/config/site";
import ScrollToTop from "@/components/heroui/Scroll";
import InstagramBanner from "@/components/public/banner/InstagramBanner";
import { createServerSupabaseClient } from "@/lib/supabase/server";
import { SuspendedPostHogPageView } from "@/components/PostHogPageView";

import { Providers } from "./providers";

export const metadata: Metadata = {
  metadataBase: new URL(
    process.env.NEXT_PUBLIC_SITE_URL || "https://necareerhub.in",
  ),
  other: {
    "google-adsense-account": "ca-pub-5443883642969751",
  },
  title: {
    default: "NE Career Hub | Discover Govt Jobs Across Northeast India",
    template: "%s | NE Career Hub",
  },
  description: siteConfig.description,
  alternates: {
    canonical: "/",
  },
  keywords: [
    "Government Jobs",
    "Assam Jobs",
    "Government Jobs meghalaya",
    "Government Jobs arunachal",
    "Government Jobs nagaland",
    "Government Jobs manipur",
    "Government Jobs tripura",
    "Government Jobs sikkim",
    "Government Jobs mizoram",
    "NE Career Hub",
  ],
  authors: [
    {
      name: "NE Career Hub",
      url: siteConfig.url,
    },
  ],
  creator: "NE Career Hub",
  openGraph: {
    title: siteConfig.name,
    description: siteConfig.description,
    url: siteConfig.url,
    siteName: siteConfig.name,
    type: "website",
    locale: "en_US",
    images: [
      {
        url: "https://bawriuwufiehjzgdfyev.supabase.co/storage/v1/object/public/FF-images/opengraph.png",
        width: 1200,
        height: 630,
        alt: "NE Career Hub Preview",
      },
    ],
  },
  icons: {
    icon: "/favicon.ico",
  },
  twitter: {
    card: "summary_large_image",
    title: "NE Career Hub | Discover Govt Jobs Across Northeast India",
    description:
      "Find official government job advertisements and career opportunities across the Northeast. No ads, no distractions.",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
    },
  },
};

export default async function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const gaId = process.env.NEXT_PUBLIC_GA_ID;
  const supabase = await createServerSupabaseClient();
  const {
    data: { session },
  } = await supabase.auth.getSession();

  return (
    <html
      suppressHydrationWarning
      data-auth={session ? "true" : "false"}
      lang="en"
    >
      <body
        className={clsx(
          "min-h-screen bg-background text-foreground font-sans antialiased",
          fontSans.variable,
        )}
      >
        <InstagramBanner />
        <Providers
          themeProps={{
            attribute: "class",
            defaultTheme: "system",
            enableSystem: true,
          }}
        >
          <SuspendedPostHogPageView />
          <ScrollToTop />
          {children}
        </Providers>

        <Analytics />
        <SpeedInsights />
        {gaId ? <GoogleAnalytics gaId={gaId} /> : null}
      </body>
    </html>
  );
}
