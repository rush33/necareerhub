import { fetchJobs } from "@/lib/jobs/jobs";
import { JobsResultProps } from "@/types/job";

import JobsListings from "./JobsListings";

export default async function JobsResult({
  searchParams,
  isGuest,
}: JobsResultProps) {
  const { jobs, hasMore, expiringJobs, nextCursor } =
    await fetchJobs(searchParams);

  return (
    <JobsListings
      expiringJobs={expiringJobs}
      hasMore={hasMore}
      initialCursor={nextCursor ?? null}
      isGuest={isGuest}
      jobs={jobs}
      searchParams={searchParams}
    />
  );
}
