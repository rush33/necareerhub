import { createServerSupabaseClient } from "@/lib/supabase/server";
import {
  Cursor,
  FetchJobWithIdParams,
  JobCardProps,
  JobDetails,
  JobSearchParams,
} from "@/types/job";
import { DbSavedJobRow } from "@/types/db";
import { hasActiveFilters } from "@/utils/helpers";

import { PAGE_SIZE } from "../constants/constants";

import { queryExpiringJobs, queryJobs } from "./queryJobs";
import { mapJobDetails, mapToJobCardWithAuth } from "./mappers";

export async function fetchJobs(
  params: JobSearchParams,
  cursor?: Cursor,
): Promise<{
  jobs: JobCardProps[];
  expiringJobs: JobCardProps[];
  hasMore: boolean;
  nextCursor: Cursor | null;
}> {
  const supabase = await createServerSupabaseClient();
  const {
    data: { session },
  } = await supabase.auth.getSession();
  const isLoggedIn = !!session;
  const isFiltered = hasActiveFilters(params);

  // Query 1 — only on unfiltered first load
  let expiringJobs: JobCardProps[] = [];
  let excludeIds: string[] = [];

  if (!isFiltered && !cursor) {
    const result = await queryExpiringJobs(supabase, isLoggedIn);

    expiringJobs = result.jobs;
    excludeIds = result.ids;
  } else if (!isFiltered && cursor) {
    const result = await queryExpiringJobs(supabase, isLoggedIn);

    excludeIds = result.ids;
  }

  // Query 2 — always runs
  const { data, error } = await queryJobs(supabase, params, excludeIds, cursor);

  if (error || !data) {
    return { jobs: [], expiringJobs, hasMore: false, nextCursor: null };
  }

  const hasMore = data.length > PAGE_SIZE;
  const trimmedData = data.slice(0, PAGE_SIZE);
  const jobs = trimmedData.map((job) =>
    mapToJobCardWithAuth(job, { isLoggedIn }),
  );

  const lastJob = trimmedData[trimmedData.length - 1];
  const nextCursor: Cursor | null =
    hasMore && lastJob
      ? {
          created_at: isFiltered ? lastJob.last_date : lastJob.created_at,
          id: lastJob.id,
        }
      : null;

  return { jobs, expiringJobs, hasMore: nextCursor !== null, nextCursor };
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
      salary_min,
      salary_max,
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
        created_at,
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
      job: mapToJobCardWithAuth(row.jobs!, { isLoggedIn: true, isSaved: true }),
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
