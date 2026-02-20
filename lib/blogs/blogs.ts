import { mapToBlog, mapToBlogCard } from "@/lib/blogs/mappers";
import { createServerSupabaseClient } from "@/lib/supabase/server";
import { Blog } from "@/types/blog";

import { queryBlogBySlug, queryBlogs } from "./queryBlogs";

export async function getBlogBySlug(slug: string): Promise<Blog | null> {
  const supabase = await createServerSupabaseClient();

  const { data, error } = await queryBlogBySlug(supabase, slug);

  if (error) {
    // eslint-disable-next-line no-console
    console.log("Blog fetch error:", error.message);

    return null;
  }

  if (!data) return null;

  return mapToBlog(data);
}

export async function getBlogs() {
  const supabase = await createServerSupabaseClient();
  const { data, error } = await queryBlogs(supabase);

  if (error) {
    // eslint-disable-next-line no-console
    console.log("Blog fetch error:", error.message);

    return null;
  }

  if (!data) return null;

  return data.map(mapToBlogCard);
}
