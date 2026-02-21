import { createServerSupabaseClient } from "@/lib/supabase/server";
import { FetchJobWithIdParams, JobDetails, JobSearchParams } from "@/types/job";
import { DbSavedJobRow } from "@/types/db";

import { PAGE_SIZE } from "../constants/constants";

import { queryJobs } from "./queryJobs";
import { mapJobDetails, mapToJobCard } from "./mappers";

export async function fetchJobs(params: JobSearchParams) {
  const supabase = await createServerSupabaseClient();
  const page = params.page ? parseInt(params.page) : 1;
  const { data, error, count } = await queryJobs(
    supabase,
    params,
    page,
    PAGE_SIZE,
  );

  if (error) {
    return { jobs: [], hasMore: false, total: 0 };
  }

  return {
    jobs: data.map(mapToJobCard),
    hasMore: count ? page * PAGE_SIZE < count : false,
    total: count || 0,
    currentPage: page,
  };
}

export async function fetchJobBySlug({
  slug,
}: FetchJobWithIdParams): Promise<JobDetails | null> {
  const supabase = await createServerSupabaseClient();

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
    .eq("slug", slug)
    .eq("is_active", true)
    .single();

  if (error) {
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
        slug,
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

export function mergeStateIntoSearchParams(
  routeState: string,
  searchParams: Record<string, string | string[] | undefined>,
): JobSearchParams {
  const normalized: JobSearchParams = {
    page: typeof searchParams.page === "string" ? searchParams.page : "1",
    q: typeof searchParams.q === "string" ? searchParams.q : "",
    category:
      typeof searchParams.category === "string" ? searchParams.category : "",
    qualification:
      typeof searchParams.qualification === "string"
        ? searchParams.qualification
        : "",
    state: routeState,
  };

  return normalized;
}
