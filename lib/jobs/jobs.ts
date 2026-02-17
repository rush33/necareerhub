import { createServerSupabaseClient } from "@/lib/supabase/server";
import { FetchJobWithIdParams, JobDetails, JobSearchParams } from "@/types/job";
import { DbSavedJobRow } from "@/types/db";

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
      created_at,
      is_active,
      sub_category,
      min_qualification,
      state,
      application_fee,
      departments (
        name,
        image_url
      ),
      saved_jobs!left ( job_id )`,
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

export async function getSavedJobs() {
  const supabase = await createServerSupabaseClient();

  const { data, error } = await supabase
    .from("saved_jobs")
    .select(
      `
      saved_at,
      jobs (
        id,
        title,
        category,
        last_date,
        is_active,
        departments (
        name,
        image_url
        )
      )
    `,
    )
    .order("saved_at", { ascending: false })
    .overrideTypes<DbSavedJobRow[]>();

  if (error) throw error;

  return (data || [])
    .filter((row) => row.jobs !== null)
    .map((row) => ({
      savedAt: row.saved_at,
      job: mapToJobCard(row.jobs!),
    }));
}
