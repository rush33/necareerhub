"use server";

import slugify from "slugify";
import { revalidatePath } from "next/cache";

import { createServerSupabaseClient } from "@/lib/supabase/server";
import { supabaseAdmin } from "@/lib/supabase/admin";

async function verifyAdmin() {
  const supabase = await createServerSupabaseClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) {
    throw new Error("Unauthorized");
  }

  const { data: profile } = await supabase
    .from("profiles")
    .select("role")
    .eq("id", user.id)
    .single();

  if (!profile || profile.role !== "admin") {
    throw new Error("Unauthorized");
  }

  return { supabase, user };
}

export async function createBlogPost(title: string, content: string) {
  const { user } = await verifyAdmin();

  const generateShortId = () => Math.random().toString(36).substring(2, 6);
  let slug = slugify(title, { lower: true, strict: true, trim: true });

  slug = `${slug}-${generateShortId()}`;

  const { error } = await supabaseAdmin.from("blogs").insert({
    title,
    content,
    slug,
    author_id: user.id,
  });

  if (error) {
    throw new Error(error.message);
  }

  revalidatePath("/blog");
  revalidatePath("/admin/blogs");
}

export async function updateBlogPost(
  id: string,
  title: string,
  content: string,
  oldSlug?: string,
) {
  await verifyAdmin();

  const slug =
    oldSlug ||
    `${slugify(title, { lower: true, strict: true, trim: true })}-${Math.random().toString(36).substring(2, 6)}`;

  const { error } = await supabaseAdmin
    .from("blogs")
    .update({
      title,
      content,
      slug,
      updated_at: new Date().toISOString(),
    })
    .eq("id", id);

  if (error) {
    throw new Error(error.message);
  }

  revalidatePath("/blog");
  if (oldSlug) {
    revalidatePath(`/blog/${oldSlug}`);
  }
  revalidatePath(`/blog/${slug}`);
  revalidatePath("/admin/blogs");
}

export async function deleteBlogPost(id: string, slug?: string) {
  await verifyAdmin();

  const { error } = await supabaseAdmin.from("blogs").delete().eq("id", id);

  if (error) {
    throw new Error(error.message);
  }

  revalidatePath("/blog");
  if (slug) {
    revalidatePath(`/blog/${slug}`);
  }
  revalidatePath("/admin/blogs");
}
