import { MetadataRoute } from "next";

import { STATES_SLUGS } from "@/lib/constants/states";
import { createServiceClient } from "@/lib/supabase/service";

const BASE = process.env.NEXT_PUBLIC_SITE_URL!;

type LatestStateRow = {
  state: string;
  latest: string; // timestamptz comes as ISO string
};

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const supabase = createServiceClient();

  // ---------------- Homepage ----------------
  const home: MetadataRoute.Sitemap = [
    {
      url: BASE,
      lastModified: new Date(),
      changeFrequency: "hourly",
      priority: 1,
    },
  ];

  // ---------------- State Pages ----------------
  // Get latest job date per state for real freshness signal
  const { data } = await supabase.rpc("latest_job_per_state");

  const latestPerState = data as LatestStateRow[] | null;

  const statePages: MetadataRoute.Sitemap = STATES_SLUGS.map((s) => {
    const last = latestPerState?.find((x) => x.state === s.slug);

    return {
      url: `${BASE}/${s.slug}-govt-jobs`,
      lastModified: last?.latest ? new Date(last.latest) : new Date(),
      changeFrequency: "hourly",
      priority: 0.9,
    };
  });

  // ---------------- Job Pages ----------------
  // Only active jobs = Google only indexes valid listings
  const { data: jobs } = await supabase
    .from("jobs")
    .select("slug, created_at")
    .eq("is_active", true)
    .order("created_at", { ascending: false });

  const jobPages: MetadataRoute.Sitemap =
    jobs?.map((job) => ({
      url: `${BASE}/job/${job.slug}`,
      lastModified: new Date(job.created_at),
      changeFrequency: "daily",
      priority: 0.8,
    })) ?? [];

  return [...home, ...statePages, ...jobPages];
}
