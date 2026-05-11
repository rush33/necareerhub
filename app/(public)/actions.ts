"use server";

import { fetchJobs } from "@/lib/jobs/jobs";
import { Cursor, JobSearchParams } from "@/types/job";

export async function loadMoreJobs(
  searchParams: JobSearchParams,
  cursor: Cursor,
  initialViewMode: "home" | "state",
) {
  return fetchJobs(searchParams, cursor, initialViewMode);
}

export async function fetchJobsForFilters(
  searchParams: JobSearchParams,
  initialViewMode: "home" | "state",
) {
  return fetchJobs(searchParams, undefined, initialViewMode);
}
