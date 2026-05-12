export const revalidate = 3600;

import BrowseByStates from "@/components/public/brose-states/BrowseByStates";
import FloatingCTAClient from "@/components/public/cta/FloatingCTAClient";
import Hero from "@/components/public/hero/Hero";
import JobsLayout from "@/components/public/jobs/JobsLayout";

export default async function Home() {
  return (
    <>
      <Hero />
      <JobsLayout />
      <BrowseByStates />
      <FloatingCTAClient />
    </>
  );
}
