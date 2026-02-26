export const revalidate = 60;

import BrowseByStates from "@/components/public/brose-states/BrowseByStates";
import FloatingCTA from "@/components/public/cta/floatingCTA";
import Hero from "@/components/public/hero/Hero";
import JobsLayout from "@/components/public/jobs/JobsLayout";
import { createServerSupabaseClient } from "@/lib/supabase/server";
import { HomePageProps } from "@/types/job";

export default async function Home({ searchParams }: HomePageProps) {
  const supabase = await createServerSupabaseClient();
  const {
    data: { session },
  } = await supabase.auth.getSession();
  const sp = await searchParams;
  const isLoggedIn = !!session;

  return (
    <>
      <Hero isLoggedIn={isLoggedIn} />
      <JobsLayout searchParams={sp} />
      <BrowseByStates />
      {!isLoggedIn && <FloatingCTA />}
    </>
  );
}
