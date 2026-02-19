import "@/styles/globals.css";
import clsx from "clsx";
import { Metadata } from "next";
import { Analytics } from "@vercel/analytics/next";
import { SpeedInsights } from "@vercel/speed-insights/next";
import { GoogleAnalytics } from "@next/third-parties/google";

import { fontSans } from "@/config/fonts";
import { siteConfig } from "@/config/site";
import ScrollToTop from "@/components/heroui/Scroll";

import { Providers } from "./providers";
export const metadata: Metadata = {
  title: {
    default: siteConfig.name,
    template: `%s | ${siteConfig.name}`,
  },
  description: siteConfig.description,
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
    type: "website",
    locale: "en_US",
    url: siteConfig.url,
    title: siteConfig.name,
    description: siteConfig.description,
    siteName: siteConfig.name,
    images: [
      {
        url: "https://bawriuwufiehjzgdfyev.supabase.co/storage/v1/object/public/necareers/Logo%20with%20label.png",
        width: 1200,
        height: 630,
      },
    ],
  },
  icons: {
    icon: "/favicon.ico",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const gaId = process.env.NEXT_PUBLIC_GA_ID;

  return (
    <html suppressHydrationWarning lang="en">
      <body
        className={clsx(
          "min-h-screen bg-background text-foreground font-sans antialiased",
          fontSans.variable,
        )}
      >
        <Providers themeProps={{ attribute: "class", defaultTheme: "dark" }}>
          <ScrollToTop />
          {children}
          <Analytics />
          {gaId ? <GoogleAnalytics gaId={gaId} /> : null}
          <SpeedInsights />
        </Providers>
      </body>
    </html>
  );
}
