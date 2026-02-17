import { Card } from "@heroui/card";
import { Skeleton } from "@heroui/skeleton";

import { title } from "@/components/heroui/primitives";

export default function SavedJobsLoading() {
  return (
    <div className="mx-auto max-w-4xl px-4 space-y-6">
      <h1 className={title()}>Saved Jobs</h1>

      <div className="grid gap-4 mt-4 md:mt-10">
        <div className="flex flex-col gap-4">
          {Array.from({ length: 3 }).map((_, i) => (
            <Card
              key={i}
              isBlurred
              className="flex flex-col md:flex-row md:items-center md:justify-between border border-default-200 rounded-xl my-2 p-4 sm:p-5 pb-1 bg-content1"
              shadow="none"
            >
              <div className="flex items-start gap-3 md:gap-4">
                {/* Avatar */}
                <Skeleton className="shrink-0 w-12 h-12 md:w-14 md:h-14 rounded-full" />

                <div className="flex-1 min-w-0 space-y-2">
                  {/* Title */}
                  <Skeleton className="h-5 w-48 md:w-72 rounded-lg" />

                  {/* Desktop: department + chip */}
                  <div className="hidden md:flex items-center gap-2 mt-2">
                    <Skeleton className="h-4 w-36 rounded-lg" />
                    <Skeleton className="h-5 w-20 rounded-full" />
                  </div>

                  {/* Desktop: last date */}
                  <Skeleton className="hidden md:block h-4 w-32 rounded-lg mt-2" />
                </div>
              </div>

              {/* Mobile metadata */}
              <div className="flex md:hidden items-center justify-between gap-2 mt-3">
                <Skeleton className="h-4 w-28 rounded-lg" />
                <Skeleton className="h-5 w-20 rounded-full" />
              </div>

              {/* View details button */}
              <Skeleton className="mt-3 md:mt-0 h-8 w-28 rounded-lg self-start md:self-center" />
            </Card>
          ))}
        </div>
      </div>
    </div>
  );
}
