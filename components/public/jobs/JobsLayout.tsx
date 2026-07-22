import { Suspense } from "react";

import { supabaseAdmin } from "@/lib/supabase/admin";
import { PAGE_SIZE } from "@/lib/constants/constants";
import { mapToJobCardWithAuth } from "@/lib/jobs/mappers";
import { queryExpiringJobs, queryJobs } from "@/lib/jobs/queryJobs";
import JobsLayoutSkeleton from "@/components/skeleton-loaders/JobsLayoutSkeleton";

import JobsLayoutClient from "./JobsLayoutClient";
import JobsResultClient from "./JobsResultClient";

export default async function JobsLayout() {
  const { jobs: expiringJobs, ids: excludeIds } =
    await queryExpiringJobs(supabaseAdmin);
  const searchParams = {
    q: "",
    state: "",
    category: "",
    qualification: "",
  };
  const { data, error } = await queryJobs(
    supabaseAdmin,
    searchParams,
    excludeIds,
    undefined,
    false,
  );
  const safeData = error || !data ? [] : data;
  const hasMore = safeData.length > PAGE_SIZE;
  const trimmedData = safeData.slice(0, PAGE_SIZE);
  const jobs = trimmedData.map((job) =>
    mapToJobCardWithAuth(job, { isLoggedIn: false }),
  );
  const lastJob = trimmedData[trimmedData.length - 1];
  const nextCursor =
    hasMore && lastJob
      ? {
          created_at: lastJob.created_at,
          id: lastJob.id,
          excludeIds: excludeIds.length > 0 ? excludeIds : undefined,
        }
      : null;

  return (
    <JobsLayoutClient>
      <Suspense
        fallback={
          <JobsLayoutSkeleton
            hasExpiring={expiringJobs.length > 0}
            viewMode="home"
          />
        }
      >
        <JobsResultClient
          baseSearchParams={searchParams}
          currentState="all"
          initialData={{
            jobs,
            expiringJobs,
            hasMore,
            nextCursor,
            viewMode: "home",
          }}
          initialViewMode="home"
        />
      </Suspense>
    </JobsLayoutClient>
  );
}
