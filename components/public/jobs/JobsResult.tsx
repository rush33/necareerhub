import { fetchJobs } from "@/lib/jobs/jobs";
import { JobsLayoutProps } from "@/types/job";

import JobsListings from "./JobsListings";

export default async function JobsResult({ searchParams }: JobsLayoutProps) {
  const { jobs, hasMore, nextCursor } = await fetchJobs(searchParams);

  return (
    <JobsListings
      hasMore={hasMore}
      initialCursor={nextCursor ?? null}
      jobs={jobs}
      searchParams={searchParams}
    />
  );
}
