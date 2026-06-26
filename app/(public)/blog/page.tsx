export const revalidate = 604800;

import { Suspense } from "react";

import { title } from "@/components/heroui/primitives";
import { getBlogs } from "@/lib/blogs/blogs";
import BlogListClient from "@/components/public/blog/BlogListClient";
import BlogCardSkeleton from "@/components/skeleton-loaders/BlogCardSkeleton";

const BlogListSkeleton = () => (
  <div className="space-y-6 md:space-y-8">
    {/* Skeleton for filter pills */}
    <div className="flex flex-wrap items-center gap-2 py-1">
      {[1, 2, 3, 4, 5].map((i) => (
        <div
          key={i}
          className="h-10 w-24 bg-default-100 dark:bg-default-50 animate-pulse rounded-lg shrink-0"
        />
      ))}
    </div>
    {/* Skeleton for blog cards */}
    <div className="grid gap-4 md:gap-6">
      <BlogCardSkeleton />
      <BlogCardSkeleton />
      <BlogCardSkeleton />
    </div>
  </div>
);

export default async function BlogPage() {
  const blogs = await getBlogs();

  if (!blogs) return <div>No blogs right now.</div>;

  return (
    <div className="mx-auto max-w-4xl space-y-6">
      <h1 className={title({ size: "md", className: "text-left block" })}>
        Blog
      </h1>

      <Suspense fallback={<BlogListSkeleton />}>
        <BlogListClient initialBlogs={blogs} />
      </Suspense>
    </div>
  );
}
