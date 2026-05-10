import { createServerSupabaseClient } from "@/lib/supabase/server";
import {
  Cursor,
  FetchJobWithIdParams,
  JobCardProps,
  JobDetails,
  JobSearchParams,
  ReelWithJob,
} from "@/types/job";
import { DbReelJobRow, DbSavedJobRow } from "@/types/db";

import { PAGE_SIZE } from "../constants/constants";
import { getCachedJobDetail, setCachedJobDetail } from "../redis/jobs";
import { createAdminSupabaseClient } from "../supabase/admin";

import { queryExpiringJobs, queryJobs, queryJobsFromReels } from "./queryJobs";
import { mapJobDetails, mapToJobCardWithAuth } from "./mappers";

export type ViewMode = "home" | "state" | "filtered";

export async function fetchJobs(
  params: JobSearchParams,
  cursor?: Cursor,
  initialViewMode: "home" | "state" = "home",
): Promise<{
  viewMode: ViewMode;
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
  const hasStateFilter = Boolean(params.state && params.state !== "all");
  const hasOtherFilters = Boolean(
    params.q ||
      params.category ||
      (params.qualification && params.qualification !== "all"),
  );
  const shouldUseFilteredMode =
    hasOtherFilters || (initialViewMode === "home" && hasStateFilter);
  const mode: ViewMode = shouldUseFilteredMode ? "filtered" : initialViewMode;
  const shouldPrioritizeStateResults = mode === "state" && hasStateFilter;

  let expiringJobs: JobCardProps[] = [];
  let excludeIds: string[] = [];

  if (mode === "home" && !cursor) {
    const result = await queryExpiringJobs(supabase, isLoggedIn);

    expiringJobs = result.jobs;
    excludeIds = result.ids;
  } else if (mode === "home" && cursor) {
    excludeIds = cursor.excludeIds ?? [];
  }

  const { data, error } = await queryJobs(
    supabase,
    params,
    excludeIds,
    cursor,
    shouldPrioritizeStateResults,
  );

  if (error || !data) {
    return {
      viewMode: mode,
      jobs: [],
      expiringJobs,
      hasMore: false,
      nextCursor: null,
    };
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
          created_at: lastJob.created_at,
          id: lastJob.id,
          state: shouldPrioritizeStateResults ? lastJob.state : undefined,
          excludeIds: excludeIds.length > 0 ? excludeIds : undefined,
        }
      : null;

  return {
    viewMode: mode,
    jobs,
    expiringJobs,
    hasMore: nextCursor !== null,
    nextCursor,
  };
}

export async function fetchJobBySlug({
  slug,
}: FetchJobWithIdParams): Promise<JobDetails | null> {
  // ── 1. Cache read ────────────────────────────────────────────────
  const cached = await getCachedJobDetail(slug);

  if (cached) {
    // Raw rows are cached before mapping; isSaved is always false here —
    // the client's useJobSaveState hook manages the real state.
    const mapped = mapJobDetails(cached as Parameters<typeof mapJobDetails>[0]);

    return { ...mapped, isSaved: false };
  }

  // ── 2. Cache miss: fetch from Supabase ───────────────────────────
  const supabase = createAdminSupabaseClient();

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
      )`,
    )
    .eq("slug", slug)
    .eq("is_active", true)
    .single();

  if (error || !data) return null;

  // ── 3. Store raw data in Redis, then map ─────────────────────────
  await setCachedJobDetail(slug, data);

  const mapped = mapJobDetails(data as Parameters<typeof mapJobDetails>[0]);

  return { ...mapped, isSaved: false };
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
        state,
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

export async function fetchJobsFromReels(): Promise<{
  reels: ReelWithJob[];
  error: string | null;
}> {
  const supabase = await createServerSupabaseClient();
  const { data, error } =
    await queryJobsFromReels(supabase).overrideTypes<DbReelJobRow[]>();

  if (error) {
    // eslint-disable-next-line no-console
    console.log("Reels jobs fetch error:", error.message);

    return { reels: [], error: error.message };
  }

  const reels: ReelWithJob[] = (data || [])
    .map((row) => {
      const nestedJob = Array.isArray(row.jobs) ? row.jobs[0] : row.jobs;

      if (!nestedJob?.id || !nestedJob.slug || !nestedJob.title) return null;

      return {
        id: row.id,
        created_at: row.created_at,
        jobs: {
          id: nestedJob.id,
          title: nestedJob.title,
          slug: nestedJob.slug,
        },
      };
    })
    .filter((item): item is ReelWithJob => item !== null);

  return { reels, error: null };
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
