import { SupabaseClient } from "@supabase/supabase-js";

import { Database } from "@/types/database.types";

export async function queryDepartments(supabase: SupabaseClient<Database>) {
  let query = supabase
    .from("departments")
    .select(
      `
      id,
      name,
      image_url
    `,
    )
    .order("created_at", { ascending: false });

  return query;
}
