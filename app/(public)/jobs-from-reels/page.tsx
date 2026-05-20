import type { Metadata } from "next";

import { NE_CAREERHUB_LOGO_URL } from "@/lib/constants/constants";

import ReelsJobsClient from "./ReelsJobsClient";

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "https://necareerhub.in";
const pagePath = "/jobs-from-reels";
const pageUrl = `${siteUrl}${pagePath}`;

export const metadata: Metadata = {
  title: "Jobs From Reels",
  description:
    "Found us from Instagram Reels? Pick the job you want and open full details.",
  alternates: {
    canonical: pagePath,
  },
  openGraph: {
    title: "Jobs From Reels | NE Career Hub",
    description:
      "Browse jobs shared on our reels and choose the one you want to view in detail.",
    url: pageUrl,
    type: "website",
    images: [
      {
        url: NE_CAREERHUB_LOGO_URL,
        width: 1200,
        height: 630,
        alt: "NE Career Hub Preview",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Jobs From Reels | NE Career Hub",
    description:
      "Choose a job from our reel links and open the full job details page.",
  },
};

export default function JobsFromReelsPage() {
  return (
    <main className="mx-auto w-full max-w-3xl">
      <header className="space-y-3">
        <p className="text-sm leading-relaxed text-default-600 sm:text-base">
          Please select the job you saw in the reel to view full details:
        </p>
      </header>

      <ReelsJobsClient baseUrl={siteUrl} />
    </main>
  );
}
