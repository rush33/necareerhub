import { Suspense } from "react";
import { Metadata } from "next";

import { StatePageProps } from "@/types/job";
import { getStateName } from "@/utils/helpers";
import { STATES_SLUGS } from "@/lib/constants/states";
import JobListSkeleton from "@/components/public/jobs/JobListingsSkeleton";

import JobListServer from "./JobListServer";

export const revalidate = 3600;

export async function generateMetadata({
  params,
}: StatePageProps): Promise<Metadata> {
  const { state } = await params;
  const stateName = getStateName(state);

  return {
    title: `${stateName} Govt Jobs 2026 | Latest Government Vacancies`,

    description: `Latest ${stateName} government job notifications updated daily. Apply for police, PSC, grade IV and district jobs in ${stateName}.`,

    alternates: {
      canonical: `/${state}-govt-jobs`,
    },
  };
}

export async function generateStaticParams() {
  return STATES_SLUGS.map((s) => ({
    state: s.slug,
  }));
}

export default async function StateJobsPage({
  params,
  searchParams,
}: StatePageProps) {
  return (
    <Suspense fallback={<JobListSkeleton />}>
      <JobListServer params={params} searchParams={searchParams} />
    </Suspense>
  );
}
