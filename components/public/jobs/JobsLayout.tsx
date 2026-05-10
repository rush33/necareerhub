import { Cursor, JobCardProps, JobSearchParams } from "@/types/job";

import JobsLayoutClient from "./JobsLayoutClient";
import JobsListings from "./JobsListings";

type JobsLayoutProps = {
  searchParams: JobSearchParams;
  user: { id: string } | null;
  jobs: {
    viewMode: "home" | "state" | "filtered";
    jobs: JobCardProps[];
    expiringJobs: JobCardProps[];
    hasMore: boolean;
    nextCursor: Cursor | null;
  };
};

export default function JobsLayout({
  searchParams,
  user,
  jobs,
}: JobsLayoutProps) {
  return (
    <JobsLayoutClient>
      <JobsListings
        currentState="all"
        expiringJobs={jobs.expiringJobs}
        hasMore={jobs.hasMore}
        initialCursor={jobs.nextCursor}
        isGuest={!user}
        jobs={jobs.jobs}
        searchParams={searchParams}
        viewMode={jobs.viewMode}
      />
    </JobsLayoutClient>
  );
}
