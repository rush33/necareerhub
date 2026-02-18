"use server";

import { fetchJobs } from "@/lib/jobs/jobs";
import { JobSearchParams } from "@/types/job";

export async function loadMoreJobs(searchParams: JobSearchParams) {
  return await fetchJobs(searchParams);
}
