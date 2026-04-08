import { title } from "@/components/heroui/primitives";
import BlogCardSkeleton from "@/components/skeleton-loaders/BlogCardSkeleton";

export default function BlogLoading() {
  const skeletons = Array.from({ length: 5 });

  return (
    <div className="mx-auto max-w-4xl space-y-6">
      {/* Real headers remain visible immediately */}
      <h1 className={`${title()} text-center`}>Blog</h1>
      <p className="text-default-500 text-sm px-2 md:pt-3 md:text-base">
        Articles, updates, and tips on government job notifications.
      </p>

      {/* Grid perfectly matches your real layout */}
      <div className="grid gap-4 mt-6 md:mt-10">
        {skeletons.map((_, index) => (
          <BlogCardSkeleton key={index} />
        ))}
      </div>
    </div>
  );
}
