import "@/styles/globals.css";
import clsx from "clsx";
import { Metadata } from "next";
import Script from "next/script";

import { fontSans } from "@/config/fonts";
import { siteConfig } from "@/config/site";
import ScrollToTop from "@/components/heroui/Scroll";
import InstagramBanner from "@/components/public/banner/InstagramBanner";
import { NE_CAREERHUB_LOGO_URL } from "@/lib/constants/constants";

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
        url: NE_CAREERHUB_LOGO_URL,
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

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const gaId = process.env.NEXT_PUBLIC_GA_ID;

  return (
    <html suppressHydrationWarning data-auth="guest" lang="en">
      <body
        className={clsx(
          "min-h-screen bg-background text-foreground font-sans antialiased",
          fontSans.variable,
        )}
      >
        <script
          dangerouslySetInnerHTML={{
            __html: `(function(){var c=document.cookie||'';var hasNech=/(?:^|;\\s*)nech-auth=([^;]+)/.test(c);var hasSupabase=/(?:^|;\\s*)sb-[^=;]*-auth-token[^=;]*=/.test(c);if(hasNech&&hasSupabase)document.documentElement.setAttribute('data-auth','authenticated');})();`,
          }}
        />
        <InstagramBanner />
        <Providers
          themeProps={{
            attribute: "class",
            defaultTheme: "system",
            enableSystem: true,
          }}
        >
          <ScrollToTop />
          {children}
        </Providers>

        {gaId ? (
          <>
            {/* 1. Fetch the gtag.js script lazily */}
            <Script
              src={`https://www.googletagmanager.com/gtag/js?id=${gaId}`}
              strategy="lazyOnload"
            />
            {/* 2. Configure Google Analytics */}
            <Script id="google-analytics" strategy="lazyOnload">
              {`
                window.dataLayer = window.dataLayer || [];
                function gtag(){dataLayer.push(arguments);}
                gtag('js', new Date());
                gtag('config', '${gaId}');
              `}
            </Script>
          </>
        ) : null}
      </body>
    </html>
  );
}
