import { SupabaseClient } from "@supabase/supabase-js";

import { Database } from "@/database.types";
import { JobSearchParams } from "@/types/job";

import { PAGE_SIZE } from "../constants/constants";

export function queryJobs(
  supabase: SupabaseClient<Database>,
  params: JobSearchParams,
  page: number = 1,
  limit: number = PAGE_SIZE,
) {
  const from = (page - 1) * limit;
  const to = from + limit - 1;

  let query = supabase
    .from("jobs")
    .select(
      `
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
    `,
      { count: "exact", head: false },
    )
    .eq("is_active", true)
    .order("created_at", { ascending: false })
    .range(from, to);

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

  if (params.qualification) {
    query = query.eq("min_qualification", params.qualification.toLowerCase());
  }

  return query;
}
