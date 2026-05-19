import { Metadata } from "next";
import { notFound } from "next/navigation";
import { Suspense } from "react";

import StateIntro from "@/components/public/jobs/StateIntro";
import { StatePageProps } from "@/types/job";
import JobsResultClient from "@/components/public/jobs/JobsResultClient";
import NotFound from "@/components/public/not-found/NotFound";
import JobsLayoutClient from "@/components/public/jobs/JobsLayoutClient";
import BrowseByStates from "@/components/public/brose-states/BrowseByStates";
import { getStateName } from "@/utils/helpers";
import { STATES_SLUGS } from "@/lib/constants/states";
import BrowseByStateQualification from "@/components/public/browse-state-qualification/BrowseByStateQualification";
import StickyAlertsBanner from "@/components/public/jobs/StickyAlertsBanner";
import { supabaseAdmin } from "@/lib/supabase/admin";
import { queryJobs } from "@/lib/jobs/queryJobs";
import { PAGE_SIZE } from "@/lib/constants/constants";
import { mapToJobCardWithAuth } from "@/lib/jobs/mappers";
import AdBanner from "@/components/public/banner/AdBanner";

export const revalidate = 43200;

export async function generateMetadata({
  params,
}: StatePageProps): Promise<Metadata> {
  const { stateSlug } = await params;

  if (!stateSlug.endsWith("-govt-jobs")) return notFound();

  const state = stateSlug.replace("-govt-jobs", "");
  const stateName = getStateName(state);

  return {
    title: `${stateName} Govt Jobs 2026 | Latest Government Vacancies`,

    description: `Latest ${stateName} government job notifications updated daily. Apply for police, PSC, grade IV and district jobs in ${stateName}.`,

    alternates: {
      canonical: `/${stateSlug}`,
    },
  };
}

export async function generateStaticParams() {
  return STATES_SLUGS.map((s) => ({
    stateSlug: `${s.slug}-govt-jobs`,
  }));
}

export default async function StateJobsPage({ params }: StatePageProps) {
  const { stateSlug } = await params;

  if (!stateSlug.endsWith("-govt-jobs")) return notFound();

  const state = stateSlug.replace("-govt-jobs", "");
  const stateObj = STATES_SLUGS.find((s) => s.slug === state);

  if (!stateObj) return <NotFound label="State" />;

  const stateName = getStateName(state) ?? "";
  const searchParams = { state };
  const { data, error } = await queryJobs(
    supabaseAdmin,
    searchParams,
    [],
    undefined,
    true,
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
          state: lastJob.state,
        }
      : null;

  return (
    <main>
      <StateIntro state={stateName} />
      <JobsLayoutClient isSearchVisible={false} isStateVisible={false}>
        <Suspense fallback={null}>
          <JobsResultClient
            baseSearchParams={searchParams}
            currentState={state}
            initialData={{
              jobs,
              expiringJobs: [],
              hasMore,
              nextCursor,
              viewMode: "state",
            }}
            initialViewMode="state"
          />
        </Suspense>
      </JobsLayoutClient>
      <StickyAlertsBanner state={stateName} />
      <BrowseByStateQualification />
      <div className="mt-5 md:mb-10 min-h-[280px] w-full block overflow-hidden">
        <AdBanner key={`${stateSlug}-bottom`} />
      </div>
      <BrowseByStates />
    </main>
  );
}
