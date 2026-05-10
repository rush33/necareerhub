import { Suspense } from "react";

import StateIntro from "@/components/public/jobs/StateIntro";
import { JobSearchParams } from "@/types/job";
import { mergeStateIntoSearchParams } from "@/lib/jobs/jobs";
import JobsResult from "@/components/public/jobs/JobsResult";
import NotFound from "@/components/public/not-found/NotFound";
import JobsLayoutClient from "@/components/public/jobs/JobsLayoutClient";
import JobListingsSkeleton from "@/components/public/jobs/JobListingsSkeleton";
import BrowseByStates from "@/components/public/brose-states/BrowseByStates";
import { getStateName } from "@/utils/helpers";
import { STATES_SLUGS } from "@/lib/constants/states";
import BrowseByStateQualification from "@/components/public/browse-state-qualification/BrowseByStateQualification";
import StickyAlertsBanner from "@/components/public/jobs/StickyAlertsBanner";
import { createServerSupabaseClient } from "@/lib/supabase/server";

type JobListServerProps = {
  params: Promise<{ state: string }>;
  searchParams: Promise<JobSearchParams>;
};

export default async function JobListServer({
  params,
  searchParams,
}: JobListServerProps) {
  const { state } = await params;
  const sp = await searchParams;
  const supabase = await createServerSupabaseClient();
  const {
    data: { session },
  } = await supabase.auth.getSession();
  const suspenseKey = JSON.stringify(sp);
  const stateObj = STATES_SLUGS.find((s) => s.slug === state);

  if (!stateObj) return <NotFound label="State" />;

  const stateName = getStateName(state) ?? "";
  const mergedParams = mergeStateIntoSearchParams(state, sp);

  return (
    <main>
      <StateIntro state={stateName} />
      <JobsLayoutClient isSearchVisible={false} isStateVisible={false}>
        <Suspense key={suspenseKey} fallback={<JobListingsSkeleton />}>
          <JobsResult
            currentState={state}
            initialViewMode="state"
            isGuest={!session}
            searchParams={mergedParams}
          />
        </Suspense>
      </JobsLayoutClient>
      <StickyAlertsBanner isGuest={!session} state={stateName} />
      <BrowseByStateQualification />
      <BrowseByStates />
    </main>
  );
}
