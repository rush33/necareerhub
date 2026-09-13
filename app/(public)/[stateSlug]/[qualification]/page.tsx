import { Metadata } from "next";
import { notFound } from "next/navigation";
import { Suspense } from "react";

import { StateQualificationPageProps } from "@/types/job";
import JobsResultClient from "@/components/public/jobs/JobsResultClient";
import NotFound from "@/components/public/not-found/NotFound";
import JobsLayoutClient from "@/components/public/jobs/JobsLayoutClient";
import JobsLayoutSkeleton from "@/components/skeleton-loaders/JobsLayoutSkeleton";
import BrowseByStates from "@/components/public/brose-states/BrowseByStates";
import { getStateName } from "@/utils/helpers";
import { STATES_SLUGS } from "@/lib/constants/states";
import { QUALIFICATIONS } from "@/lib/constants/qualifications";
import StateQualificationIntro from "@/components/public/jobs/StateQualificationIntro";
import BrowseByStateQualification from "@/components/public/browse-state-qualification/BrowseByStateQualification";
import StickyAlertsBanner from "@/components/public/jobs/StickyAlertsBanner";
import { supabaseAdmin } from "@/lib/supabase/admin";
import { queryJobs } from "@/lib/jobs/queryJobs";
import { PAGE_SIZE } from "@/lib/constants/constants";
import { mapToJobCardWithAuth } from "@/lib/jobs/mappers";

export const revalidate = 43200;

export async function generateMetadata({
  params,
}: StateQualificationPageProps): Promise<Metadata> {
  const { stateSlug, qualification } = await params;

  if (!stateSlug.endsWith("-govt-jobs")) return notFound();

  const state = stateSlug.replace("-govt-jobs", "");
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

  return {
    title: `${qualLabel} Govt Jobs in ${stateName} 2026 | Latest Vacancies`,
    description: `Apply for ${qualLabel.toLowerCase()} government jobs in ${stateName}. Latest vacancies, eligibility and updates.`,

    alternates: {
      canonical: `/${stateSlug}/${qualification}`,
    },

    robots: {
      index: true,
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
        stateSlug: `${state.slug}-govt-jobs`,
        qualification: q.value.replace(/_/g, "-"),
      });
    }
  }

  return params;
}

export default async function StateQualificationPage({
  params,
}: StateQualificationPageProps) {
  const { stateSlug, qualification } = await params;

  if (!stateSlug.endsWith("-govt-jobs")) return notFound();

  const state = stateSlug.replace("-govt-jobs", "");
  const originalQualValue = qualification.replace(/-/g, "_");

  const stateObj = STATES_SLUGS.find((s) => s.slug === state);

  const qualLabel = QUALIFICATIONS.filter((q) => q.value !== "all").find(
    (q) => q.value === originalQualValue,
  )?.label;

  if (!stateObj) return <NotFound label="State" />;
  if (!qualLabel) return <NotFound label="Qualification" />;

  const stateName = getStateName(state) ?? "";
  const searchParams = {
    state,
    qualification: originalQualValue,
  };
  const { data, error } = await queryJobs(
    supabaseAdmin,
    searchParams,
    [],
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
        }
      : null;

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "ItemList",
    name: `${qualLabel} Government Jobs in ${stateName}`,
    description: `Apply for ${qualLabel.toLowerCase()} government jobs in ${stateName}. Latest vacancies, eligibility and updates.`,
    url: `https://necareerhub.in/${stateSlug}/${qualification}`,
    itemListElement: jobs.map((job, index) => ({
      "@type": "ListItem",
      position: index + 1,
      url: `https://necareerhub.in/job/${job.slug}`,
    })),
  };

  return (
    <main>
      <script
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        type="application/ld+json"
      />
      <StateQualificationIntro qualification={qualLabel} state={stateName} />
      <JobsLayoutClient
        isQualificationVisible={false}
        isSearchVisible={false}
        isStateVisible={false}
      >
        <Suspense
          fallback={
            <JobsLayoutSkeleton stateName={stateName} viewMode="state" />
          }
        >
          <JobsResultClient
            baseSearchParams={searchParams}
            currentState={stateName}
            initialData={{
              jobs,
              expiringJobs: [],
              hasMore,
              nextCursor,
              viewMode: "filtered",
            }}
            initialViewMode="state"
          />
        </Suspense>
      </JobsLayoutClient>
      <StickyAlertsBanner state={stateName} />
      <BrowseByStateQualification />
      <BrowseByStates />
    </main>
  );
}
