import { Skeleton } from "@heroui/skeleton";

export default function JobListingsSkeleton() {
  return (
    <div className="flex flex-col gap-4 lg:col-span-3">
      {Array.from({ length: 3 }).map((_, i) => (
        <div key={i} className="min-w-0">
          {/* Desktop Skeleton */}
          <div className="hidden md:flex items-center justify-between border border-default-200 rounded-xl my-2 p-4 sm:p-5 pb-1 bg-content1">
            <div className="flex items-start gap-4 flex-1 ">
              {/* Avatar */}
              <Skeleton className="shrink-0 w-14 h-14 sm:w-20 sm:h-20 rounded-full" />

              <div className="flex-1">
                {/* Title */}
                <Skeleton className="h-5 w-2/3 rounded-md" />

                {/* Meta row */}
                <div className="flex items-center gap-2 mt-2">
                  <Skeleton className="h-4 w-40 rounded-md" />
                  <Skeleton className="h-6 w-20 rounded-full" />
                </div>

                {/* Last date */}
                <Skeleton className="h-4 w-40 rounded-md mt-2" />
              </div>
            </div>

            {/* CTA placeholder */}
            <Skeleton className="h-8 w-28 rounded-lg" />
          </div>

          {/* Mobile Skeleton */}
          <div className="flex md:hidden flex-col border border-default-200 rounded-xl my-2 p-4 pb-1 bg-content1">
            <div className="flex items-start gap-3">
              {/* Avatar */}
              <Skeleton className="shrink-0 w-12 h-12 rounded-md" />

              <div className="flex-1">
                {/* Title */}
                <Skeleton className="h-4 w-3/4 rounded-md" />
                {/* Department */}
                <Skeleton className="h-3 w-1/2 rounded-md mt-1" />
              </div>
            </div>

            {/* Chips row */}
            <div className="flex items-center justify-between gap-2 mt-3">
              <Skeleton className="h-6 w-24 rounded-full" />
              <Skeleton className="h-6 w-32 rounded-full" />
            </div>

            {/* CTA */}
            <div className="flex justify-center py-2">
              <Skeleton className="h-4 w-24 rounded-lg" />
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}
