import { Skeleton } from "@heroui/skeleton";

export default function BlogLoading() {
  return (
    <article className="md:py-10">
      {/* HERO HEADER SKELETON */}
      <header className="mx-auto max-w-4xl px-4 text-center">
        {/* Title Skeleton */}
        <div className="flex flex-col items-center gap-3">
          <Skeleton className="h-8 w-3/4 rounded-lg sm:h-10 md:h-12" />
          <Skeleton className="h-8 w-2/3 rounded-lg sm:h-10 md:hidden" />
        </div>

        {/* Author Info Skeleton */}
        <div className="mt-6 flex items-center justify-center gap-4">
          <Skeleton className="h-10 w-10 flex-shrink-0 rounded-full" />
          <div className="flex flex-col gap-2 text-left">
            <Skeleton className="h-4 w-32 rounded-lg" />
            <Skeleton className="h-3 w-40 rounded-lg" />
          </div>
        </div>

        <hr className="my-8 border-default-200" />
      </header>

      {/* CONTENT SKELETON */}
      <section className="mx-auto max-w-3xl px-4">
        <div className="space-y-4">
          {/* Paragraph skeletons */}
          <Skeleton className="h-4 w-full rounded-lg" />
          <Skeleton className="h-4 w-full rounded-lg" />
          <Skeleton className="h-4 w-5/6 rounded-lg" />

          <div className="py-4" />

          {/* Heading skeleton */}
          <Skeleton className="h-7 w-2/3 rounded-lg" />

          <div className="py-2" />

          {/* More paragraph skeletons */}
          <Skeleton className="h-4 w-full rounded-lg" />
          <Skeleton className="h-4 w-full rounded-lg" />
          <Skeleton className="h-4 w-4/5 rounded-lg" />

          <div className="py-4" />

          {/* Another heading skeleton */}
          <Skeleton className="h-7 w-1/2 rounded-lg" />

          <div className="py-2" />

          {/* More content skeletons */}
          <Skeleton className="h-4 w-full rounded-lg" />
          <Skeleton className="h-4 w-full rounded-lg" />
          <Skeleton className="h-4 w-full rounded-lg" />
          <Skeleton className="h-4 w-3/4 rounded-lg" />

          <div className="py-4" />

          {/* Code block skeleton */}
          <Skeleton className="h-32 w-full rounded-lg" />

          <div className="py-4" />

          {/* Final paragraphs */}
          <Skeleton className="h-4 w-full rounded-lg" />
          <Skeleton className="h-4 w-full rounded-lg" />
          <Skeleton className="h-4 w-2/3 rounded-lg" />
        </div>
      </section>
    </article>
  );
}
