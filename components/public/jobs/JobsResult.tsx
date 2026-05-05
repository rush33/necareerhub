import { fetchJobs } from "@/lib/jobs/jobs";
import { JobsResultProps } from "@/types/job";

import JobsListings from "./JobsListings";

export default async function JobsResult({
  searchParams,
  isGuest,
  initialViewMode,
  currentState,
}: JobsResultProps) {
  const { jobs, hasMore, expiringJobs, nextCursor, viewMode } = await fetchJobs(
    searchParams,
    undefined,
    initialViewMode,
  );

  return (
    <JobsListings
      currentState={currentState}
      expiringJobs={expiringJobs}
      hasMore={hasMore}
      initialCursor={nextCursor ?? null}
      isGuest={isGuest}
      jobs={jobs}
      searchParams={searchParams}
      viewMode={viewMode}
    />
  );
}
