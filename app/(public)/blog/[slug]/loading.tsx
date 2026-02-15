import { Skeleton } from "@heroui/skeleton";

export default function BlogLoading() {
  return (
    <article className="md:py-10">
      {/* HERO HEADER SKELETON */}
      <header className="mx-auto max-w-3xl px-4">
        {/* Title Skeleton */}
        <div className="space-y-3">
          <Skeleton className="h-8 w-3/4 rounded-lg sm:h-10 md:h-10" />
          <Skeleton className="h-8 w-1/2 rounded-lg sm:h-10 md:h-10" />
        </div>

        {/* Author Info Skeleton */}
        <div className="mt-6 flex items-center gap-4">
          <Skeleton className="h-8 w-8 rounded-full flex-shrink-0" />
          <div className="flex flex-col gap-2 flex-1">
            <Skeleton className="h-4 w-32 rounded-lg" />
            <Skeleton className="h-3 w-40 rounded-lg" />
          </div>
        </div>

        <hr className="my-8 border-default-200" />
      </header>

      {/* CONTENT SKELETON */}
      <section className="mx-auto max-w-3xl px-4">
        <div className="space-y-6">
          {/* First paragraph */}
          <div className="space-y-3">
            <Skeleton className="h-4 w-full rounded-lg" />
            <Skeleton className="h-4 w-full rounded-lg" />
            <Skeleton className="h-4 w-4/5 rounded-lg" />
          </div>

          {/* Heading */}
          <Skeleton className="h-7 w-2/3 rounded-lg mt-10" />

          {/* Second paragraph */}
          <div className="space-y-3">
            <Skeleton className="h-4 w-full rounded-lg" />
            <Skeleton className="h-4 w-full rounded-lg" />
            <Skeleton className="h-4 w-full rounded-lg" />
            <Skeleton className="h-4 w-3/4 rounded-lg" />
          </div>

          {/* Subheading */}
          <Skeleton className="h-6 w-1/2 rounded-lg mt-8" />

          {/* Third paragraph */}
          <div className="space-y-3">
            <Skeleton className="h-4 w-full rounded-lg" />
            <Skeleton className="h-4 w-full rounded-lg" />
            <Skeleton className="h-4 w-5/6 rounded-lg" />
          </div>

          {/* Another heading */}
          <Skeleton className="h-7 w-3/5 rounded-lg mt-10" />

          {/* Fourth paragraph */}
          <div className="space-y-3">
            <Skeleton className="h-4 w-full rounded-lg" />
            <Skeleton className="h-4 w-full rounded-lg" />
            <Skeleton className="h-4 w-full rounded-lg" />
            <Skeleton className="h-4 w-2/3 rounded-lg" />
          </div>

          {/* Subheading */}
          <Skeleton className="h-6 w-2/5 rounded-lg mt-8" />

          {/* Fifth paragraph */}
          <div className="space-y-3">
            <Skeleton className="h-4 w-full rounded-lg" />
            <Skeleton className="h-4 w-full rounded-lg" />
            <Skeleton className="h-4 w-4/5 rounded-lg" />
          </div>

          {/* Last paragraph */}
          <div className="space-y-3">
            <Skeleton className="h-4 w-full rounded-lg" />
            <Skeleton className="h-4 w-full rounded-lg" />
            <Skeleton className="h-4 w-3/5 rounded-lg" />
          </div>
        </div>
      </section>
    </article>
  );
}
