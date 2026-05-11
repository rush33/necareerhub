// export const revalidate = 86400;

import BrowseByStates from "@/components/public/brose-states/BrowseByStates";
import FloatingCTAClient from "@/components/public/cta/FloatingCTAClient";
import Hero from "@/components/public/hero/Hero";
import JobsLayout from "@/components/public/jobs/JobsLayout";
import { HomePageProps } from "@/types/job";

export default async function Home({ searchParams }: HomePageProps) {
  const sp = await searchParams;

  return (
    <>
      <Hero />
      <JobsLayout searchParams={sp} />
      <BrowseByStates />
      <FloatingCTAClient />
    </>
  );
}
