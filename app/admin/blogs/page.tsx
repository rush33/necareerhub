import { Button } from "@heroui/button";
import { Suspense } from "react";

import BlogList from "@/components/admin/BlogList";
import { createServerSupabaseClient } from "@/lib/supabase/server";

export default async function ManageBlogsPage() {
  const supabase = await createServerSupabaseClient();

  const { data, error } = await supabase
    .from("blogs")
    .select(
      `
      id,
      title,
      slug,
      created_at,
      updated_at,
      profiles (
        name,
        avatar_url
      )
    `,
    )
    .order("created_at", { ascending: false });

  if (error) {
    // eslint-disable-next-line no-console
    console.error("Error fetching blogs for admin:", error);
  }

  const blogs = data || [];

  return (
    <Suspense
      fallback={
        <div className="text-center py-10">Loading blog articles...</div>
      }
    >
      <div className="space-y-6">
        {/* Header */}
        <div className="flex items-start justify-between">
          <div>
            <h1 className="text-4xl font-bold tracking-tight">Manage Blogs</h1>
          </div>

          <Button
            as="a"
            className="font-bold"
            color="secondary"
            href="/admin/blogs/new"
            startContent={<span className="text-lg">+</span>}
          >
            Write Blog Post
          </Button>
        </div>

        <BlogList initialBlogs={blogs} />
      </div>
    </Suspense>
  );
}
