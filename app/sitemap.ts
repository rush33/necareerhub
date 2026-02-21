import { MetadataRoute } from "next";

import { STATES_SLUGS } from "@/lib/constants/states";
import { createClient } from "@/lib/supabase/client";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const base = process.env.NEXT_PUBLIC_SITE_URL!;
  const supabase = createClient();

  // ---------- 1) Homepage ----------
  const home: MetadataRoute.Sitemap = [
    {
      url: base,
      changeFrequency: "hourly",
      priority: 1,
      lastModified: new Date(),
    },
  ];

  // ---------- 2) State SEO Pages ----------
  const statePages: MetadataRoute.Sitemap = STATES_SLUGS.map((s) => ({
    url: `${base}/${s.slug}-govt-jobs`,
    changeFrequency: "hourly",
    priority: 0.9,
    lastModified: new Date(),
  }));

  // ---------- 3) Job Detail Pages ----------
  // IMPORTANT: only active jobs
  const { data: jobs } = await supabase
    .from("jobs")
    .select("slug, updated_at, created_at")
    .eq("is_active", true);

  const jobPages: MetadataRoute.Sitemap =
    jobs?.map((job) => ({
      url: `${base}/job/${job.slug}`,
      lastModified: job.updated_at ?? job.created_at,
      changeFrequency: "daily",
      priority: 0.8,
    })) ?? [];

  return [...home, ...statePages, ...jobPages];
}
