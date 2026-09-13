import { SupabaseClient } from "@supabase/supabase-js";

import { Database } from "@/types/database.types";

export async function queryBlogs(supabase: SupabaseClient<Database>) {
  let query = supabase
    .from("blogs")
    .select(
      `
      id,
      title,
      slug,
      author_id,
      type,
      created_at,
      updated_at,
      profiles (
        name,
        avatar_url
      )
    `,
    )
    .order("created_at", { ascending: false });

  return query;
}

export async function queryBlogSlugs(supabase: SupabaseClient<Database>) {
  const query = supabase.from("blogs").select("slug").order("created_at", {
    ascending: false,
  });

  return query;
}

export async function queryBlogBySlug(
  supabase: SupabaseClient<Database>,
  slug: string,
) {
  let query = supabase
    .from("blogs")
    .select(
      `
      id,
      title,
      content,
      slug,
      author_id,
      type,
      created_at,
      updated_at,
      profiles (
        name,
        avatar_url
      )
    `,
    )
    .eq("slug", slug)
    .maybeSingle();

  return query;
}
