export const revalidate = 3600;

import { Suspense } from "react";

import BrowseByStates from "@/components/public/brose-states/BrowseByStates";
import FloatingCTAClient from "@/components/public/cta/FloatingCTAClient";
import Hero from "@/components/public/hero/Hero";
import JobListSkeleton from "@/components/public/jobs/JobListingsSkeleton";
import DynamicJobsSection from "@/components/DynamicJobsSection";
import { HomePageProps } from "@/types/job";

export default async function Home({ searchParams }: HomePageProps) {
  return (
    <>
      <Hero />
      <Suspense fallback={<JobListSkeleton />}>
        <DynamicJobsSection searchParams={searchParams} />
      </Suspense>
      <BrowseByStates />
      <FloatingCTAClient />
    </>
  );
}
