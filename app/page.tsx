import Hero from "@/components/Hero";
import JobListings from "@/components/JobListings";
import { fetchAllJobs } from "@/lib/jobs";

export default async function Home() {
  const jobs = await fetchAllJobs();

  return (
    <>
      <Hero />
      <JobListings title="Latest Government & PSU Jobs" jobs={jobs} />
    </>
  );
}
