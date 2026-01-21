import Hero from "@/components/hero/Hero";
import JobListings from "@/components/jobs/JobListings";
import { fetchAllJobs } from "@/lib/jobs";

export default async function Home() {
  const jobs = await fetchAllJobs();

  return (
    <>
      <Hero />
      <JobListings jobs={jobs} />
    </>
  );
}
