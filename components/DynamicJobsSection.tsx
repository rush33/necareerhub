import JobsLayout from "@/components/public/jobs/JobsLayout";
import { fetchJobs } from "@/lib/jobs/jobs";
import { createServerSupabaseClient } from "@/lib/supabase/server";
import { JobSearchParams } from "@/types/job";

type DynamicJobsSectionProps = {
  searchParams: Promise<JobSearchParams>;
};

export default async function DynamicJobsSection({
  searchParams,
}: DynamicJobsSectionProps) {
  const sp = await searchParams;
  const supabase = await createServerSupabaseClient();

  const userPromise = supabase.auth.getUser();
  const jobsPromise = fetchJobs(sp, undefined, "home");

  const [userResult, jobs] = await Promise.all([userPromise, jobsPromise]);

  return (
    <JobsLayout
      jobs={jobs}
      searchParams={sp}
      user={userResult.data.user ? { id: userResult.data.user.id } : null}
    />
  );
}
