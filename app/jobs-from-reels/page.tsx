import type { Metadata } from "next";

import { fetchJobsFromReels } from "@/lib/jobs/jobs";

import JobList from "./JobList";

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
        url: "https://bawriuwufiehjzgdfyev.supabase.co/storage/v1/object/public/metadata-images/opengraph.png",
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

export default async function JobsFromReelsPage() {
  const { reels, error } = await fetchJobsFromReels();

  if (error) {
    return (
      <main className="mx-auto w-full max-w-3xl">
        <h1 className="text-2xl font-semibold text-foreground sm:text-3xl">
          Jobs From Reels
        </h1>
        <p className="mt-3 text-sm text-danger-600 sm:text-base">
          We could not load jobs right now. Please try again in a moment.
        </p>
      </main>
    );
  }

  return (
    <main className="mx-auto w-full max-w-3xl">
      <header className="space-y-3">
        <p className="text-sm leading-relaxed text-default-600 sm:text-base">
          Please select the job you saw in the reel to view full details:
        </p>
      </header>

      <JobList baseUrl={siteUrl} reels={reels} />
    </main>
  );
}
