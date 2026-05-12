import { mapToBlog, mapToBlogCard } from "@/lib/blogs/mappers";
import { createPublicServerClient } from "@/lib/supabase/public-server";
import { Blog } from "@/types/blog";

import { queryBlogBySlug, queryBlogs, queryBlogSlugs } from "./queryBlogs";

export async function getBlogBySlug(slug: string): Promise<Blog | null> {
  const supabase = createPublicServerClient();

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
  const supabase = createPublicServerClient();
  const { data, error } = await queryBlogs(supabase);

  if (error) {
    // eslint-disable-next-line no-console
    console.log("Blog fetch error:", error.message);

    return null;
  }

  if (!data) return null;

  return data.map(mapToBlogCard);
}

export async function getBlogSlugs() {
  const supabase = createPublicServerClient();
  const { data, error } = await queryBlogSlugs(supabase);

  if (error) {
    // eslint-disable-next-line no-console
    console.log("Blog slugs fetch error:", error.message);

    return [];
  }

  return (data ?? []).map((blog) => blog.slug);
}
