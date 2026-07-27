import { EXPIRING_DAYS } from "@/lib/constants/constants";

import JobCardSkeleton from "./JobCardSkeleton";

interface JobsLayoutSkeletonProps {
  viewMode?: "home" | "state" | "filtered";
  stateName?: string;
  hasExpiring?: boolean;
}

export default function JobsLayoutSkeleton({
  viewMode = "home",
  stateName = "State",
  hasExpiring = false,
}: JobsLayoutSkeletonProps) {
  if (viewMode === "home") {
    return (
      <div className="space-y-6">
        {hasExpiring && (
          <section className="space-y-3">
            <div className="flex items-center gap-3">
              <div className="flex items-center gap-1.5 shrink-0">
                <span className="block w-2 h-2 rounded-full bg-danger-400 animate-pulse" />
                <span className="text-md md:text-lg font-semibold t text-red-700 dark:text-red-300">
                  Closing in {EXPIRING_DAYS} days
                </span>
              </div>
            </div>
            <div className="flex flex-col gap-3">
              <JobCardSkeleton />
              <JobCardSkeleton />
            </div>
          </section>
        )}

        <section className="space-y-4">
          {hasExpiring && (
            <div className="flex items-center gap-3">
              <span className="text-md md:text-lg font-semibold text-default-500">
                Latest Jobs
              </span>
            </div>
          )}
          <div className="flex flex-col gap-4">
            <JobCardSkeleton />
            <JobCardSkeleton />
            <JobCardSkeleton />
          </div>
        </section>
      </div>
    );
  }

  if (viewMode === "state") {
    return (
      <div className="space-y-6">
        <section className="space-y-4">
          <div className="flex items-center gap-3">
            <span className="text-md md:text-lg font-semibold text-default-500">
              {stateName} State Level Jobs
            </span>
          </div>
          <div className="flex flex-col gap-4">
            <JobCardSkeleton />
            <JobCardSkeleton />
          </div>
        </section>

        <section className="space-y-4">
          <div className="flex items-center gap-3">
            <span className="text-md md:text-lg font-semibold text-default-500">
              All India Jobs
            </span>
          </div>
          <div className="flex flex-col gap-4">
            <JobCardSkeleton />
          </div>
        </section>
      </div>
    );
  }

  if (viewMode === "filtered") {
    return (
      <div className="space-y-6">
        <section className="space-y-4">
          <div className="flex items-center gap-3">
            <span className="text-md md:text-lg font-semibold text-default-500">
              Search Results
            </span>
          </div>
          <div className="flex flex-col gap-4">
            <JobCardSkeleton />
            <JobCardSkeleton />
            <JobCardSkeleton />
          </div>
        </section>
      </div>
    );
  }

  return null;
}
