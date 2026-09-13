import { Metadata } from "next";
import { notFound } from "next/navigation";
import { Suspense } from "react";

import StateIntro from "@/components/public/jobs/StateIntro";
import { StatePageProps } from "@/types/job";
import JobsResultClient from "@/components/public/jobs/JobsResultClient";
import NotFound from "@/components/public/not-found/NotFound";
import JobsLayoutClient from "@/components/public/jobs/JobsLayoutClient";
import JobsLayoutSkeleton from "@/components/skeleton-loaders/JobsLayoutSkeleton";
import BrowseByStates from "@/components/public/brose-states/BrowseByStates";
import { getStateIdFromSlug, getStateName } from "@/utils/helpers";
import { STATES_SLUGS } from "@/lib/constants/states";
import BrowseByStateQualification from "@/components/public/browse-state-qualification/BrowseByStateQualification";
import StickyAlertsBanner from "@/components/public/jobs/StickyAlertsBanner";
import { supabaseAdmin } from "@/lib/supabase/admin";
import { queryJobs } from "@/lib/jobs/queryJobs";
import { PAGE_SIZE } from "@/lib/constants/constants";
import { mapToJobCardWithAuth } from "@/lib/jobs/mappers";
import AdBanner from "@/components/public/banner/AdBanner";
import { getStateMetadata } from "@/lib/constants/stateMetadata";
import StateJobsInsights from "@/components/public/state-insights/StateJobsInsights";

export const revalidate = 21600; // 6 hours cache

export async function generateMetadata({
  params,
}: StatePageProps): Promise<Metadata> {
  const { stateSlug } = await params;

  if (!stateSlug.endsWith("-govt-jobs")) return notFound();

  const state = stateSlug.replace("-govt-jobs", "");
  const stateName = getStateName(state);
  const meta = getStateMetadata(state, stateName);

  return {
    title: meta.title,
    description: meta.description,
    keywords: meta.keywords,
    alternates: {
      canonical: `https://necareerhub.in/${stateSlug}`,
    },
    openGraph: {
      title: meta.title,
      description: meta.description,
      url: `https://necareerhub.in/${stateSlug}`,
      siteName: "NE Career Hub",
      locale: "en_IN",
      type: "website",
    },
    twitter: {
      card: "summary",
      title: meta.title,
      description: meta.description,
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
  const stateId = getStateIdFromSlug(state);
  const searchParams = { state };

  // Fetch paginated job listings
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
          state: lastJob.states?.name ?? undefined,
        }
      : null;

  // Fetch minimal data required for snapshot stats info
  const { data: snapshotJobs, error: snapshotError } = await supabaseAdmin
    .from("jobs")
    .select("title, last_date")
    .eq("is_active", true)
    .or(`state_id.eq.${stateId},state_id.is.null`);

  if (snapshotError) {
    console.error("[StateIntro] Failed to load state snapshot:", snapshotError);
  }

  const activeJobs = snapshotJobs || [];

  // Date boundary calculation setups
  const today = new Date();

  today.setHours(0, 0, 0, 0);

  const nextWeek = new Date(today);

  nextWeek.setDate(today.getDate() + 7);
  nextWeek.setHours(23, 59, 59, 999);

  let closingThisWeek = 0;
  let nearestJob: (typeof activeJobs)[0] | null = null;

  // Optimized single-pass analysis over active entries
  activeJobs.forEach((job) => {
    if (!job.last_date) return;
    const lastDate = new Date(job.last_date);

    if (lastDate >= today) {
      if (lastDate <= nextWeek) closingThisWeek++;
      if (!nearestJob || lastDate < new Date(nearestJob.last_date!)) {
        nearestJob = job;
      }
    }
  });

  let nextDeadlineText = "No upcoming deadlines";

  if (nearestJob) {
    const dateObj = new Date((nearestJob as any).last_date);
    const formattedDate = dateObj.toLocaleDateString("en-US", {
      month: "short",
      day: "numeric",
    });
    let cleanTitle = (nearestJob as any).title
      .split(" Recruitment")[0]
      .split(" – ")[0];

    if (cleanTitle.length > 30) {
      cleanTitle = cleanTitle.substring(0, 27) + "...";
    }
    nextDeadlineText = `${cleanTitle} – ${formattedDate}`;
  }

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "ItemList",
    name: `${stateName} Government Jobs`,
    description: `Browse active and upcoming government and PSU job vacancies in ${stateName}.`,
    url: `https://necareerhub.in/${stateSlug}`,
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
      <StateIntro
        snapshotData={{
          totalActive: activeJobs.length,
          closingThisWeek,
          nextDeadlineText,
        }}
        state={stateName}
      />
      <JobsLayoutClient isSearchVisible={false} isStateVisible={false}>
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
              viewMode: "state",
            }}
            initialViewMode="state"
          />
        </Suspense>
      </JobsLayoutClient>
      <StickyAlertsBanner state={stateName} />
      <BrowseByStateQualification />
      <StateJobsInsights state={stateName} />
      <div className="mt-5 md:mb-10 min-h-[280px] w-full block overflow-hidden">
        <AdBanner key={`${stateSlug}-bottom`} />
      </div>
      <BrowseByStates />
    </main>
  );
}
