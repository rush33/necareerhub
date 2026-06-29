import { notFound } from "next/navigation";

import BlogForm from "@/components/admin/BlogForm";
import { createServerSupabaseClient } from "@/lib/supabase/server";

interface EditBlogPageProps {
  params: Promise<{
    slug: string;
  }>;
}

export default async function EditBlogPage({ params }: EditBlogPageProps) {
  const { slug } = await params;
  const supabase = await createServerSupabaseClient();

  const { data: blog, error } = await supabase
    .from("blogs")
    .select("id, title, content, slug, type")
    .eq("slug", slug)
    .maybeSingle();

  if (error || !blog) {
    return notFound();
  }

  return (
    <div className="space-y-6">
      <BlogForm
        initialData={{
          id: blog.id,
          title: blog.title,
          content: blog.content,
          slug: blog.slug,
          type: blog.type || undefined,
        }}
        mode="edit"
      />
    </div>
  );
}
