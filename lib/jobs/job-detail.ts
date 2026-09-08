import { FetchJobWithIdParams, JobDetails } from "@/types/job";

import { createPublicServerClient } from "../supabase/public-server";

import { mapJobDetails } from "./mappers";

export async function fetchJobBySlug({
  slug,
}: FetchJobWithIdParams): Promise<JobDetails | null> {
  const supabase = createPublicServerClient();

  const { data, error } = await supabase
    .from("jobs")
    .select(
      `id,
      slug,
      title,
      category,
      overview,
      description,
      last_date,
      apply_url,
      advertisement_url,
      source_website,
      created_at,
      is_active,
      salary_min,
      salary_max,
      departments (
        name,
        image_url
      ),
      states (
        name
      )`,
    )
    .eq("slug", slug)
    .eq("is_active", true)
    .single();

  if (error || !data) return null;

  const mapped = mapJobDetails(
    data as unknown as Parameters<typeof mapJobDetails>[0],
  );

  return { ...mapped, isSaved: false };
}
