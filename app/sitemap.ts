import { MetadataRoute } from "next";

import { STATES_SLUGS } from "@/lib/constants/states";
import { QUALIFICATIONS } from "@/lib/constants/qualifications";
import { createServiceClient } from "@/lib/supabase/service";

// Cache the sitemap for 1 hour (3600 seconds) to save database reads
export const revalidate = 3600;

const BASE = process.env.NEXT_PUBLIC_SITE_URL!;

type LatestStateRow = {
  state: string;
  latest: string;
};

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const supabase = createServiceClient();

  // 1. Homepage & Static Routes
  const staticRoutes: MetadataRoute.Sitemap = [
    {
      url: BASE,
      lastModified: new Date(),
      changeFrequency: "hourly",
      priority: 1,
    },
    {
      url: `${BASE}/about`,
      lastModified: new Date(),
      changeFrequency: "monthly",
      priority: 0.5,
    },
    {
      url: `${BASE}/blog`,
      lastModified: new Date(),
      changeFrequency: "weekly",
      priority: 0.9,
    },
    {
      url: `${BASE}/privacy`,
      lastModified: new Date(),
      changeFrequency: "monthly",
      priority: 0.5,
    },
    {
      url: `${BASE}/terms`,
      lastModified: new Date(),
      changeFrequency: "monthly",
      priority: 0.5,
    },
  ];

  // 2. Fetch Latest Job Dates per State
  const { data: stateData } = await supabase.rpc("latest_job_per_state");
  const latestPerState = stateData as LatestStateRow[] | null;

  // 3. State Pages & State+Qualification Pages
  const statePages: MetadataRoute.Sitemap = [];
  const stateQualificationPages: MetadataRoute.Sitemap = [];

  STATES_SLUGS.forEach((s) => {
    const last = latestPerState?.find((x) => x.state === s.slug);
    const stateLastModified = last?.latest ? new Date(last.latest) : new Date();

    // Push the base state page (e.g., /mizoram-govt-jobs)
    statePages.push({
      url: `${BASE}/${s.slug}-govt-jobs`,
      lastModified: stateLastModified,
      changeFrequency: "hourly",
      priority: 0.9,
    });

    // Loop through qualifications to create sub-routes (e.g., /mizoram-govt-jobs/graduate)
    QUALIFICATIONS.filter((q) => q.value !== "all").forEach((q) => {
      if (q.value === "all") return;

      const qualSlug = q.value.replace("_", "-");

      stateQualificationPages.push({
        url: `${BASE}/${s.slug}-govt-jobs/${qualSlug}`,
        lastModified: stateLastModified,
        changeFrequency: "daily",
        priority: 0.8,
      });
    });
  });

  // 4. Dynamic Blog Pages
  const { data: blogs } = await supabase
    .from("blogs")
    .select("slug, updated_at")
    .order("updated_at", { ascending: false });

  const blogPages: MetadataRoute.Sitemap =
    blogs?.map((blog) => ({
      url: `${BASE}/blog/${blog.slug}`,
      lastModified: new Date(blog.updated_at),
      changeFrequency: "weekly",
      priority: 0.8,
    })) ?? [];

  // 5. Job Pages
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
      priority: 0.7,
    })) ?? [];

  return [
    ...staticRoutes,
    ...statePages,
    ...stateQualificationPages,
    ...blogPages,
    ...jobPages,
  ];
}
