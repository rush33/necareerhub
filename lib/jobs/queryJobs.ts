import { SupabaseClient } from "@supabase/supabase-js";

import { Database } from "@/database.types";
import { Cursor, JobCardProps, JobSearchParams } from "@/types/job";
import { getQualificationRank } from "@/utils/helpers";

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
  state,
  last_date,
  created_at,
  is_active,
  saved_jobs!left (
    job_id,
    user_id
  ),
  departments (
    name,
    image_url
  )
`;

function applyFilters(query: any, params: JobSearchParams) {
  if (params.q) {
    const s = params.q.toLowerCase();

    query = query.or([`title.ilike.%${s}%`, `keywords.cs.{${s}}`].join(","));
  }
  if (params.state && params.state !== "all") {
    const s = params.state.toLowerCase();

    query = query.or(`state.eq.${s},state.eq.all`);
  }
  if (params.category) {
    const categories = params.category
      .split(",")
      .map((c) => c.trim().toLowerCase())
      .filter(Boolean);

    query = query.in("sub_category", categories);
  }
  if (params.qualification && params.qualification !== "all") {
    const selectedValue = params.qualification.toLowerCase();

    const exactMatchDegrees = ["iti", "medical", "engineering"];

    if (exactMatchDegrees.includes(selectedValue)) {
      query = query.eq("min_qualification", selectedValue);
    } else {
      const rank = getQualificationRank(selectedValue);

      if (rank !== 999) {
        query = query.lte("min_qualification_rank", rank);
      } else {
        query = query.eq("min_qualification", selectedValue);
      }
    }
  }

  return query;
}

export function queryJobs(
  supabase: SupabaseClient<Database>,
  params: JobSearchParams,
  excludeIds: string[],
  cursor: Cursor | undefined,
  prioritizeStateResults = false,
) {
  let query = supabase
    .from("jobs")
    .select(JOB_SELECT, { count: "exact", head: false })
    .eq("is_active", true)
    .limit(PAGE_SIZE + 1);

  if (prioritizeStateResults) {
    query = query
      .order("state", { ascending: false })
      .order("created_at", { ascending: false })
      .order("id", { ascending: false });
  } else {
    query = query
      .order("created_at", { ascending: false })
      .order("id", { ascending: false });
  }

  if (cursor) {
    if (prioritizeStateResults && cursor.state) {
      query = query.or(
        `state.lt.${cursor.state},and(state.eq.${cursor.state},created_at.lt.${cursor.created_at}),and(state.eq.${cursor.state},created_at.eq.${cursor.created_at},id.lt.${cursor.id})`,
      );
    } else {
      query = query.or(
        `created_at.lt.${cursor.created_at},and(created_at.eq.${cursor.created_at},id.lt.${cursor.id})`,
      );
    }
  }

  if (excludeIds.length > 0) {
    const formattedIds = excludeIds.map((id) => `"${id}"`).join(",");

    query = query.not("id", "in", `(${formattedIds})`);
  }

  query = applyFilters(query, params);

  return query;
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
  isLoggedIn: boolean,
): Promise<{
  jobs: JobCardProps[];
  ids: string[];
}> {
  const now = new Date().toISOString();
  const cutoff = new Date(
    Date.now() + EXPIRING_DAYS * 24 * 60 * 60 * 1000,
  ).toISOString();

  const { data, error } = await supabase
    .from("jobs")
    .select(JOB_SELECT, { count: "exact", head: false })
    .eq("is_active", true)
    .gte("last_date", now)
    .lte("last_date", cutoff)
    .order("last_date", { ascending: true })
    .limit(EXPIRING_LIMIT);

  if (error || !data) return { jobs: [], ids: [] };

  const jobs = data.map((job) => mapToJobCardWithAuth(job, { isLoggedIn }));
  const ids = jobs.map((j) => j.id);

  return { jobs, ids };
}
