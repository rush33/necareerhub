import { SupabaseClient } from "@supabase/supabase-js";

import { Database } from "@/database.types";
import { JobSearchParams } from "@/types/job";

export async function queryJobs(
  supabase: SupabaseClient<Database>,
  params: JobSearchParams,
) {
  let query = supabase
    .from("jobs")
    .select(
      `
      id,
      title,
      category,
      last_date,
      keywords,
      created_at,
      is_active,
      departments (
        name,
        image_url
      )
    `,
    )
    .eq("is_active", true)
    .order("created_at", { ascending: false });

  if (params.q) {
    const s = params.q.toLowerCase();

    query = query.or([`title.ilike.%${s}%`, `keywords.cs.{${s}}`].join(","));
  }

  if (params.state && params.state !== "all") {
    query = query.eq("state", params.state.toLowerCase());
  }

  if (params.category) {
    const categories = params.category
      .split(",")
      .map((c) => c.trim().toLowerCase())
      .filter(Boolean);

    query = query.in("sub_category", categories);
    console.log(query);
  }

  if (params.qualification) {
    query = query.eq("min_qualification", params.qualification.toLowerCase());
  }

  return query;
}
