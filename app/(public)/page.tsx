export const revalidate = 60;
import { Metadata } from "next";

import FloatingCTA from "@/components/public/cta/floatingCTA";
import Hero from "@/components/public/hero/Hero";
import JobsLayout from "@/components/public/jobs/JobsLayout";
import { HomePageProps } from "@/types/job";

export async function generateMetadata({
  searchParams,
}: HomePageProps): Promise<Metadata> {
  const sp = await searchParams;
  const page = sp.page ? parseInt(sp.page as string) : 1;

  const title = page > 1 ? `Jobs - Page ${page}` : "Jobs";

  return {
    title,
    openGraph: {
      title,
    },
  };
}

export default async function Home({ searchParams }: HomePageProps) {
  const sp = await searchParams;

  return (
    <>
      <Hero />
      <JobsLayout searchParams={sp} />
      <FloatingCTA />
    </>
  );
}
