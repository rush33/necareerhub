import { title } from "@/components/heroui/primitives";
import BlogCardSkeleton from "@/components/skeleton-loaders/BlogCardSkeleton";

export default function BlogLoading() {
  const skeletons = Array.from({ length: 4 });

  return (
    <div className="mx-auto max-w-4xl space-y-6">
      <h1 className={title({ size: "md", className: "text-left block" })}>
        Blog
      </h1>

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

        {/* Grid perfectly matches your real layout */}
        <div className="grid gap-4 md:gap-6">
          {skeletons.map((_, index) => (
            <BlogCardSkeleton key={index} />
          ))}
        </div>
      </div>
    </div>
  );
}
