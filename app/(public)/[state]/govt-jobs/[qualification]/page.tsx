import { Suspense } from "react";
import { Metadata } from "next";

import { StateQualificationPageProps } from "@/types/job";
import { getStateName } from "@/utils/helpers";
import { STATES_SLUGS } from "@/lib/constants/states";
import { QUALIFICATIONS } from "@/lib/constants/qualifications";
import JobListSkeleton from "@/components/public/jobs/JobListingsSkeleton";

import QualJobListServer from "./QualJobListServer";

export const revalidate = 3600;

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

  return {
    title: `${qualLabel} Govt Jobs in ${stateName} 2026 | Latest Vacancies`,
    description: `Apply for ${qualLabel.toLowerCase()} government jobs in ${stateName}. Latest vacancies, eligibility and updates.`,

    alternates: {
      canonical: `/${state}-govt-jobs/${qualification}`,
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
  return (
    <Suspense fallback={<JobListSkeleton />}>
      <QualJobListServer params={params} searchParams={searchParams} />
    </Suspense>
  );
}
