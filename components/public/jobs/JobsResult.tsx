import { fetchJobs } from "@/lib/jobs/jobs";
import { JobsLayoutProps } from "@/types/job";

import JobsListings from "./JobsListings";

export default async function JobsResult({ searchParams }: JobsLayoutProps) {
  const jobs = await fetchJobs(searchParams);

  return <JobsListings jobs={jobs} />;
}
