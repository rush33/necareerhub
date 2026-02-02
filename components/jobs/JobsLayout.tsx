import { Suspense } from "react";

import { JobsLayoutProps } from "@/types/job";

import JobListingsSkeleton from "./JobListingsSkeleton";
import JobsLayoutClient from "./JobsLayoutClient";
import JobsResult from "./JobsResult";

export default function JobsLayout({ searchParams }: JobsLayoutProps) {
  return (
    <JobsLayoutClient>
      <Suspense fallback={<JobListingsSkeleton />}>
        <JobsResult searchParams={searchParams} />
      </Suspense>
    </JobsLayoutClient>
  );
}
