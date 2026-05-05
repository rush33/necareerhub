import { Suspense } from "react";

import { JobsLayoutProps } from "@/types/job";
import { createServerSupabaseClient } from "@/lib/supabase/server";

import JobListingsSkeleton from "./JobListingsSkeleton";
import JobsLayoutClient from "./JobsLayoutClient";
import JobsResult from "./JobsResult";

export default async function JobsLayout({ searchParams }: JobsLayoutProps) {
  const supabase = await createServerSupabaseClient();
  const {
    data: { session },
  } = await supabase.auth.getSession();
  const suspenseKey = JSON.stringify(searchParams);

  return (
    <JobsLayoutClient>
      <Suspense key={suspenseKey} fallback={<JobListingsSkeleton />}>
        <JobsResult
          currentState="all"
          initialViewMode="home"
          isGuest={!session}
          searchParams={searchParams}
        />
      </Suspense>
    </JobsLayoutClient>
  );
}
