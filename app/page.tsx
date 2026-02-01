export const revalidate = 60;
import Hero from "@/components/hero/Hero";
import JobsLayout from "@/components/jobs/JobsLayout";
import { fetchJobs } from "@/lib/jobs/jobs";
import { HomePageProps } from "@/types/page";

export default async function Home({ searchParams }: HomePageProps) {
  const sp = await searchParams;

  const jobs = await fetchJobs({
    q: sp.q,
    state: sp.state,
    category: sp.category,
    qualification: sp.qualification,
  });

  return (
    <>
      <Hero />
      <JobsLayout jobs={jobs} />
    </>
  );
}
