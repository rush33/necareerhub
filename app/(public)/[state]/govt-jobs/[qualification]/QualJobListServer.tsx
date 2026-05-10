import { Suspense } from "react";

import { JobSearchParams } from "@/types/job";
import { mergeStateIntoSearchParams } from "@/lib/jobs/jobs";
import JobsResult from "@/components/public/jobs/JobsResult";
import NotFound from "@/components/public/not-found/NotFound";
import JobsLayoutClient from "@/components/public/jobs/JobsLayoutClient";
import JobListingsSkeleton from "@/components/public/jobs/JobListingsSkeleton";
import BrowseByStates from "@/components/public/brose-states/BrowseByStates";
import { getStateName } from "@/utils/helpers";
import { STATES_SLUGS } from "@/lib/constants/states";
import { QUALIFICATIONS } from "@/lib/constants/qualifications";
import StateQualificationIntro from "@/components/public/jobs/StateQualificationIntro";
import BrowseByStateQualification from "@/components/public/browse-state-qualification/BrowseByStateQualification";
import StickyAlertsBanner from "@/components/public/jobs/StickyAlertsBanner";
import { createServerSupabaseClient } from "@/lib/supabase/server";

type QualJobListServerProps = {
  params: Promise<{ state: string; qualification: string }>;
  searchParams: Promise<JobSearchParams>;
};

export default async function QualJobListServer({
  params,
  searchParams,
}: QualJobListServerProps) {
  const { state, qualification } = await params;
  const sp = await searchParams;
  const supabase = await createServerSupabaseClient();
  const {
    data: { session },
  } = await supabase.auth.getSession();

  const originalQualValue = qualification.replace(/-/g, "_");

  const suspenseKey = JSON.stringify({
    ...sp,
    qualification: originalQualValue,
  });
  const stateObj = STATES_SLUGS.find((s) => s.slug === state);

  const qualLabel = QUALIFICATIONS.filter((q) => q.value !== "all").find(
    (q) => q.value === originalQualValue,
  )?.label;

  if (!stateObj) return <NotFound label="State" />;
  if (!qualLabel) return <NotFound label="Qualification" />;

  const stateName = getStateName(state) ?? "";

  const mergedParams = mergeStateIntoSearchParams(state, {
    ...sp,
    qualification: originalQualValue,
  });

  return (
    <main>
      <StateQualificationIntro qualification={qualLabel} state={stateName} />
      <JobsLayoutClient
        isQualificationVisible={false}
        isSearchVisible={false}
        isStateVisible={false}
      >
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
