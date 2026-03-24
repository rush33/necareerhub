"use server";

import { fetchJobs } from "@/lib/jobs/jobs";
import { Cursor, JobSearchParams } from "@/types/job";

export async function loadMoreJobs(
  searchParams: JobSearchParams,
  cursor: Cursor,
) {
  return fetchJobs(searchParams, cursor);
}
