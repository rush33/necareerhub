import { createServerSupabaseClient } from "@/utils/supabase/server";
import { FetchJobWithIdParams, JobDetails, JobSearchParams } from "@/types/job";

import { queryJobs } from "./queryJobs";
import { mapJobDetails, mapToJobCard } from "./mappers";

export async function fetchJobs(params: JobSearchParams) {
  const supabase = await createServerSupabaseClient();

  const query = await queryJobs(supabase, params);
  const { data, error } = await query;

  if (error) {
    /* eslint-disable no-console */
    console.error(error);

    return [];
  }

  return data.map(mapToJobCard);
}

export async function fetchJobById({
  id,
}: FetchJobWithIdParams): Promise<JobDetails | null> {
  const supabase = await createServerSupabaseClient();

  const { data, error } = await supabase
    .from("jobs")
    .select(
      `id,
      title,
      category,
      overview,
      description,
      last_date,
      apply_url,
      advertisement_url,
      source_website,
      keywords,
      created_at,
      is_active,
      sub_category,
      min_qualification,
      state,
      application_fee,
      departments (
        name,
        image_url
      )`,
    )
    .eq("id", id)
    .eq("is_active", true)
    .single();

  if (error) {
    console.log("Error fetching job:", error.message);

    return null;
  }

  if (!data) return null;

  return mapJobDetails(data);
}
