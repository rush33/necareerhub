export const revalidate = 300;

import JobDetails from "@/components/public/jobs/JobDetails";
import { fetchJobById } from "@/lib/jobs/jobs";
import { JobPageProps } from "@/types/job";
import NotFound from "@/components/public/not-found/NotFound";
import { createServerSupabaseClient } from "@/lib/supabase/server";

export default async function JobDetailPage({ params }: JobPageProps) {
  const { id } = await params;
  const supabase = await createServerSupabaseClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  const job = await fetchJobById({ id });

  if (!job) return <NotFound label="Job" />;

  return <JobDetails isLoggedIn={!!user} job={job} />;
}
