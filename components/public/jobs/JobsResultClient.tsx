"use client";

import { useEffect, useMemo, useState } from "react";
import { useSearchParams } from "next/navigation";

import { fetchJobsForFilters } from "@/app/(public)/actions";
import { Cursor, JobCardProps, JobSearchParams } from "@/types/job";

import JobsListings from "./JobsListings";

type JobsResultClientProps = {
  initialData: {
    jobs: JobCardProps[];
    expiringJobs: JobCardProps[];
    hasMore: boolean;
    nextCursor: Cursor | null;
    viewMode: "home" | "state" | "filtered";
  };
  currentState: string;
  initialViewMode: "home" | "state";
  baseSearchParams: JobSearchParams;
};

export default function JobsResultClient({
  initialData,
  currentState,
  initialViewMode,
  baseSearchParams,
}: JobsResultClientProps) {
  const query = useSearchParams();
  const [data, setData] = useState(initialData);

  const mergedParams = useMemo<JobSearchParams>(
    () => ({
      ...baseSearchParams,
      state: baseSearchParams.state || query?.get("state") || "",
      q: query?.get("q") ?? "",
      category: query?.get("category") ?? "",
      qualification:
        baseSearchParams.qualification || query?.get("qualification") || "",
    }),
    [baseSearchParams, query],
  );

  const key = JSON.stringify(mergedParams);
  const initialKey = JSON.stringify(baseSearchParams);

  useEffect(() => {
    let active = true;

    const run = async () => {
      if (key === initialKey) {
        setData(initialData);

        return;
      }

      const result = await fetchJobsForFilters(mergedParams, initialViewMode);

      if (active) setData(result);
    };

    void run();

    return () => {
      active = false;
    };
  }, [initialData, initialKey, initialViewMode, key, mergedParams]);

  return (
    <JobsListings
      isGuest
      currentState={currentState}
      expiringJobs={data.expiringJobs}
      hasMore={data.hasMore}
      initialCursor={data.nextCursor}
      jobs={data.jobs}
      searchParams={mergedParams}
      viewMode={data.viewMode}
    />
  );
}
