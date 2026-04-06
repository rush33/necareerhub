"use client";
import { Button } from "@heroui/button";
import { useState, useTransition } from "react";

import { Cursor, JobListingProps } from "@/types/job";
import { loadMoreJobs } from "@/app/(public)/actions";
import { QUALIFICATIONS } from "@/lib/constants/qualifications";
import { getStateName, hasActiveFilters } from "@/utils/helpers";

import { ExpiringJobsSection } from "./ExpiringJobsSection";
import { MainJobsSection } from "./MainJobsSection";

const JobsListings = ({
  jobs: initialJobs,
  expiringJobs,
  hasMore: initialHasMore,
  searchParams,
  initialCursor,
  isGuest,
}: JobListingProps & { initialCursor: Cursor | null; isGuest: boolean }) => {
  const [jobs, setJobs] = useState(initialJobs);
  const [hasMore, setHasMore] = useState(initialHasMore);
  const [isPending, startTransition] = useTransition();
  const [cursor, setCursor] = useState<Cursor | null>(initialCursor);

  const isFiltered = hasActiveFilters(searchParams);
  const showExpiring = !isFiltered && expiringJobs.length > 0;
  const stateName = getStateName(searchParams.state ?? "") ?? "State";
  const qualificationLabel = searchParams.qualification
    ? QUALIFICATIONS.find((q) => q.value === searchParams.qualification)?.label
    : undefined;

  const handleLoadMore = () => {
    if (!cursor) return;

    startTransition(async () => {
      const result = await loadMoreJobs(searchParams, cursor);

      setJobs((prev) => [...prev, ...result.jobs]);
      setHasMore(result.hasMore);
      setCursor(result.nextCursor ?? null);
    });
  };

  return (
    <main className="lg:col-span-3 space-y-6">
      {showExpiring && <ExpiringJobsSection jobs={expiringJobs} />}

      <MainJobsSection
        hasExpiring={showExpiring}
        isGuest={isGuest}
        jobs={jobs}
        qualificationLabel={qualificationLabel}
        stateName={stateName}
      />

      {hasMore && jobs.length > 0 && (
        <div className="flex justify-center mt-4">
          <Button
            color="secondary"
            disabled={isPending}
            isLoading={isPending}
            size="sm"
            variant="flat"
            onPress={handleLoadMore}
          >
            {isPending ? "Loading" : "View More Jobs"}
          </Button>
        </div>
      )}
    </main>
  );
};

export default JobsListings;
