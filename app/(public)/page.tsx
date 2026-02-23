export const revalidate = 60;

import BrowseByStates from "@/components/public/brose-states/BrowseByStates";
import FloatingCTA from "@/components/public/cta/floatingCTA";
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
      <FloatingCTA />
    </>
  );
}
