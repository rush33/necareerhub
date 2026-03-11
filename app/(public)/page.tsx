export const revalidate = 60;

import { redirect } from "next/navigation";

import BrowseByStates from "@/components/public/brose-states/BrowseByStates";
import FloatingCTA from "@/components/public/cta/floatingCTA";
import Hero from "@/components/public/hero/Hero";
import JobsLayout from "@/components/public/jobs/JobsLayout";
import { createServerSupabaseClient } from "@/lib/supabase/server";
import { HomePageProps } from "@/types/job";

export default async function Home({ searchParams }: HomePageProps) {
  const supabase = await createServerSupabaseClient();

  const {
    data: { user },
  } = await supabase.auth.getUser();

  const isLoggedIn = !!user;
  const sp = await searchParams;

  return (
    <>
      <Hero isLoggedIn={isLoggedIn} />
      <JobsLayout searchParams={sp} />
      <BrowseByStates />
      {!isLoggedIn && <FloatingCTA />}
    </>
  );
}
