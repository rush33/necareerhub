export const revalidate = 60;
import Hero from "@/components/hero/Hero";
import JobListings from "@/components/jobs/JobListings";
import { fetchJobs } from "@/lib/jobs/jobs";
import { PageProps } from "@/types/page";

export default async function Home({ searchParams }: PageProps) {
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
      <JobListings jobs={jobs} />
    </>
  );
}
