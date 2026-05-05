import { Suspense } from "react";
import { Metadata } from "next";

import { StateQualificationPageProps } from "@/types/job";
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
import { createServiceClient } from "@/lib/supabase/service";
import { createServerSupabaseClient } from "@/lib/supabase/server";

export async function generateMetadata({
  params,
}: StateQualificationPageProps): Promise<Metadata> {
  const { state, qualification } = await params;

  const stateName = getStateName(state);
  const originalQualValue = qualification.replace(/-/g, "_");

  const qualLabel = QUALIFICATIONS.find(
    (q) => q.value === originalQualValue,
  )?.label;

  if (!qualLabel) {
    return {
      title: "Jobs Not Found",
      robots: { index: false },
    };
  }

  // ✅ fetch count only (fast)
  const supabase = createServiceClient();

  const { count } = await supabase
    .from("jobs")
    .select("*", { count: "exact", head: true })
    .eq("state", state)
    .eq("min_qualification", originalQualValue)
    .eq("is_active", true);

  const hasJobs = (count ?? 0) > 0;

  return {
    title: `${qualLabel} Govt Jobs in ${stateName} 2026 | Latest Vacancies`,
    description: hasJobs
      ? `Apply for ${qualLabel.toLowerCase()} government jobs in ${stateName}. Latest vacancies, eligibility and updates.`
      : `Currently no ${qualLabel.toLowerCase()} jobs in ${stateName}. Check back soon or explore other qualifications.`,

    alternates: {
      canonical: `/${state}-govt-jobs/${qualification}`,
    },

    robots: {
      index: hasJobs, // 🔥 key fix
      follow: true,
    },
  };
}

export async function generateStaticParams() {
  const params = [];

  for (const state of STATES_SLUGS) {
    for (const q of QUALIFICATIONS) {
      if (q.value === "all") continue;

      params.push({
        state: state.slug,
        qualification: q.value.replace(/_/g, "-"),
      });
    }
  }

  return params;
}

export default async function StateQualificationPage({
  params,
  searchParams,
}: StateQualificationPageProps) {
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
