import { MetadataRoute } from "next";

import { STATES_SLUGS } from "@/lib/constants/states";
import { createServiceClient } from "@/lib/supabase/service";

export const dynamic = "force-dynamic";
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
      changeFrequency: "weekly", // Blogs update when new articles are posted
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
    // Add /contact later
  ];

  // 2. State Pages
  const { data: stateData } = await supabase.rpc("latest_job_per_state");
  const latestPerState = stateData as LatestStateRow[] | null;

  const statePages: MetadataRoute.Sitemap = STATES_SLUGS.map((s) => {
    const last = latestPerState?.find((x) => x.state === s.slug);

    return {
      url: `${BASE}/${s.slug}-govt-jobs`,
      lastModified: last?.latest ? new Date(last.latest) : new Date(),
      changeFrequency: "hourly",
      priority: 0.9,
    };
  });

  // 3. Dynamic Blog Pages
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

  // 4. Job Pages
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

  return [...staticRoutes, ...statePages, ...blogPages, ...jobPages];
}
