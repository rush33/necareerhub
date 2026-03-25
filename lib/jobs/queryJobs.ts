import { SupabaseClient } from "@supabase/supabase-js";

import { Database } from "@/database.types";
import { Cursor, JobCardProps, JobSearchParams } from "@/types/job";
import { hasActiveFilters } from "@/utils/helpers";

import {
  EXPIRING_DAYS,
  EXPIRING_LIMIT,
  PAGE_SIZE,
} from "../constants/constants";
import { QUALIFICATIONS } from "../constants/qualifications";

import { mapToJobCard } from "./mappers";

const JOB_SELECT = `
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
      const qualificationMatch = QUALIFICATIONS.find(
        (q) => q.value === selectedValue,
      );

      if (qualificationMatch) {
        query = query.lte("min_qualification_rank", qualificationMatch.rank);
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
) {
  const isFiltered = hasActiveFilters(params);

  let query = supabase
    .from("jobs")
    .select(JOB_SELECT, { count: "exact", head: false })
    .eq("is_active", true)
    .limit(PAGE_SIZE + 1);

  if (isFiltered) {
    query = query
      .order("last_date", { ascending: true })
      .order("id", { ascending: false });
  } else {
    query = query
      .order("created_at", { ascending: false })
      .order("id", { ascending: false });
  }

  if (cursor) {
    if (isFiltered) {
      query = query.or(
        `last_date.gt.${cursor.created_at},and(last_date.eq.${cursor.created_at},id.lt.${cursor.id})`,
      );
    } else {
      query = query.or(
        `created_at.lt.${cursor.created_at},and(created_at.eq.${cursor.created_at},id.lt.${cursor.id})`,
      );
    }
  }

  if (excludeIds.length > 0) {
    query = query.not("id", "in", `(${excludeIds.join(",")})`);
  }

  query = applyFilters(query, params);

  return query;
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

  const { data, error } = await supabase
    .from("jobs")
    .select(JOB_SELECT, { count: "exact", head: false })
    .eq("is_active", true)
    .gte("last_date", now)
    .lte("last_date", cutoff)
    .order("last_date", { ascending: true })
    .limit(EXPIRING_LIMIT);

  if (error || !data) return { jobs: [], ids: [] };

  const jobs = data.map(mapToJobCard);
  const ids = jobs.map((j) => j.id);

  return { jobs, ids };
}
