import { SupabaseClient } from "@supabase/supabase-js";

import { Database } from "@/types/database.types";
import { Cursor, JobCardProps, JobSearchParams } from "@/types/job";
import { DbJobCardRow } from "@/types/db";
import { getStateIdFromSlug } from "@/utils/helpers";

import {
  EXPIRING_DAYS,
  EXPIRING_LIMIT,
  PAGE_SIZE,
} from "../constants/constants";

import { mapToJobCardWithAuth } from "./mappers";

const JOB_SELECT = `
  id,
  slug,
  title,
  category,
  states (
    name
  ),
  last_date,
  created_at,
  is_active,
  departments (
    name,
    image_url
  )
` as const;

function getQualificationMapping(
  val: string,
): { type: "level" | "degree"; ids: number[] } | null {
  switch (val.toLowerCase()) {
    case "8th_pass":
      return { type: "degree", ids: [1] };
    case "10th_pass":
      return { type: "degree", ids: [2] };
    case "12th_pass":
      return { type: "degree", ids: [3] };
    case "engineering":
      return { type: "degree", ids: [16] };
    case "medical":
      return { type: "degree", ids: [22] };
    case "iti":
      return { type: "level", ids: [2] };
    case "diploma":
      return { type: "level", ids: [3] };
    case "graduate":
      return { type: "level", ids: [4] };
    case "post_graduate":
      return { type: "level", ids: [5] };
    default:
      return null;
  }
}

async function applyFilters(
  supabase: SupabaseClient<Database>,
  query: any,
  params: JobSearchParams,
) {
  console.log(
    "[applyFilters] Applying filters on params:",
    JSON.stringify(params),
  );

  if (params.q) {
    const s = params.q.toLowerCase();

    console.log("[applyFilters] Applying text search filter for:", s);
    query = query.or([`title.ilike.%${s}%`, `keywords.cs.{${s}}`].join(","));
  }
  if (params.state && params.state !== "all") {
    const s = params.state.toLowerCase();
    const stateId = getStateIdFromSlug(s);

    console.log(
      "[applyFilters] Applying state filter for:",
      s,
      "resolved state_id:",
      stateId,
    );
    if (stateId) {
      // State pages include national jobs, represented by a null state_id.
      query = query.or(`state_id.eq.${stateId},state_id.is.null`);
    }
  }
  if (params.category) {
    console.log(
      "[applyFilters] Resolving category unique key lookup for:",
      params.category,
    );
    const { data: sector } = await (supabase as any)
      .from("master_sectors")
      .select("id")
      .eq("legacy_key", params.category.toLowerCase())
      .maybeSingle();

    console.log(
      "[applyFilters] Category lookup resolved sector:",
      JSON.stringify(sector),
    );
    if (sector && (sector as any).id) {
      query = query.eq("sector_id", (sector as any).id);
    } else {
      query = query.eq("sector_id", -1);
    }
  }
  if (params.qualification && params.qualification !== "all") {
    const mapping = getQualificationMapping(params.qualification);

    console.log(
      "[applyFilters] Resolved qualification mapping for:",
      params.qualification,
      "mapping:",
      JSON.stringify(mapping),
    );
    if (mapping) {
      const { type, ids } = mapping;
      const filterColumn =
        type === "degree" ? "degree_id" : "qualification_level_id";

      console.log(
        "[applyFilters] Querying 'job_eligibility_criteria' table on column:",
        filterColumn,
        "with IDs:",
        ids,
      );
      const { data: criteriaRows, error: criteriaError } = await (
        supabase as any
      )
        .from("job_eligibility_criteria")
        .select("job_id")
        .in(filterColumn, ids);

      if (criteriaError) {
        console.error(
          "[applyFilters] Error querying job_eligibility_criteria:",
          JSON.stringify(criteriaError),
        );
      }

      const jobIds = ((criteriaRows ?? []) as any[]).map((r) => r.job_id);

      console.log(
        "[applyFilters] Resolved matching jobIds count:",
        jobIds.length,
        "jobIds:",
        JSON.stringify(jobIds),
      );

      if (jobIds.length > 0) {
        query = query.in("id", jobIds);
      } else {
        console.log(
          "[applyFilters] No matching jobIds found. Forcing query to return zero results.",
        );
        query = query.eq("id", "00000000-0000-0000-0000-000000000000");
      }
    }
  }

  return query;
}

export async function queryJobs(
  supabase: SupabaseClient<Database>,
  params: JobSearchParams,
  excludeIds: string[],
  cursor: Cursor | undefined,
  prioritizeStateResults = false,
) {
  console.log(
    "[queryJobs] Invoked with params:",
    JSON.stringify(params),
    "excludeIds count:",
    excludeIds.length,
    "cursor:",
    JSON.stringify(cursor),
  );

  let query = supabase
    .from("jobs")
    .select(JOB_SELECT)
    .eq("is_active", true)
    .limit(PAGE_SIZE + 1);

  query = query
    .order("created_at", { ascending: false })
    .order("id", { ascending: false });

  if (cursor) {
    query = query.or(
      `created_at.lt.${cursor.created_at},and(created_at.eq.${cursor.created_at},id.lt.${cursor.id})`,
    );
  }

  if (excludeIds.length > 0) {
    const formattedIds = excludeIds.map((id) => `"${id}"`).join(",");

    query = query.not("id", "in", `(${formattedIds})`);
  }

  query = await applyFilters(supabase, query, params);

  console.log("[queryJobs] Executing query on Supabase 'jobs' table...");
  const { data, error } = await (query as unknown as PromiseLike<{
    data: DbJobCardRow[] | null;
    error: any;
  }>);

  console.log(
    "[queryJobs] Execution complete. Fetched rows count:",
    data?.length ?? 0,
    "error:",
    error ? JSON.stringify(error) : "null",
  );

  return { data, error };
}

export function queryJobsFromReels(supabase: SupabaseClient<Database>) {
  return supabase
    .from("ig_reels")
    .select(
      "id, created_at, job_id, jobs!ig_reels_job_id_fkey(id, title, slug)",
    )
    .order("created_at", { ascending: false });
}

export async function queryExpiringJobs(
  supabase: SupabaseClient<Database>,
): Promise<{
  jobs: JobCardProps[];
  ids: string[];
}> {
  const now = new Date().toISOString();
  const cutoff = new Date(
    Date.now() + EXPIRING_DAYS * 24 * 60 * 60 * 1000,
  ).toISOString();

  const { data, error } = await (supabase
    .from("jobs")
    .select(JOB_SELECT)
    .eq("is_active", true)
    .gte("last_date", now)
    .lte("last_date", cutoff)
    .order("last_date", { ascending: true })
    .limit(EXPIRING_LIMIT) as unknown as PromiseLike<{
    data: DbJobCardRow[] | null;
    error: any;
  }>);

  if (error || !data) return { jobs: [], ids: [] };

  // Always unauthenticated on the server; client hydrates saved/auth state.
  const jobs = data.map((job) =>
    mapToJobCardWithAuth(job, { isLoggedIn: false }),
  );
  const ids = jobs.map((j) => j.id);

  return { jobs, ids };
}
