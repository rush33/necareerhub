import { DbSavedJobRow } from "@/types/db";

import { createServerSupabaseClient } from "../supabase/server";

import { mapToJobCardWithAuth } from "./mappers";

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
