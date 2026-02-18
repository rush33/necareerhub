import { fetchJobs } from "@/lib/jobs/jobs";
import { JobsLayoutProps } from "@/types/job";

import JobsListings from "./JobsListings";

export default async function JobsResult({ searchParams }: JobsLayoutProps) {
  const currentPage = parseInt(searchParams.page || "1");
  const pagePromises = Array.from({ length: currentPage }, (_, i) =>
    fetchJobs({ ...searchParams, page: (i + 1).toString() }),
  );

  const results = await Promise.all(pagePromises);
  const allJobs = results.flatMap((result) => result.jobs);
  const hasMore = results[results.length - 1].hasMore;

  const prevPage = currentPage > 1 ? currentPage - 1 : null;
  const nextPage = hasMore ? currentPage + 1 : null;

  return (
    <>
      {prevPage && (
        <link
          href={`?${new URLSearchParams({ ...searchParams, page: prevPage.toString() }).toString()}`}
          rel="prev"
        />
      )}
      {nextPage && (
        <link
          href={`?${new URLSearchParams({ ...searchParams, page: nextPage.toString() }).toString()}`}
          rel="next"
        />
      )}

      <JobsListings
        hasMore={hasMore}
        jobs={allJobs}
        searchParams={searchParams}
      />
    </>
  );
}
