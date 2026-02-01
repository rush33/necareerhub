export const revalidate = 60;
import Hero from "@/components/hero/Hero";
import JobsLayout from "@/components/jobs/JobsLayout";
import { HomePageProps } from "@/types/job";

export default async function Home({ searchParams }: HomePageProps) {
  const sp = await searchParams;

  return (
    <>
      <Hero />
      <JobsLayout searchParams={sp} />
    </>
  );
}
