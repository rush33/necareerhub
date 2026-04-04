import { fetchJobs } from "@/lib/jobs/jobs";
import { JobsLayoutProps } from "@/types/job";

import JobsListings from "./JobsListings";

export default async function JobsResult({
  searchParams,
  isGuest,
}: JobsLayoutProps) {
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
