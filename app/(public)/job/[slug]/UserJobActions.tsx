import SaveJobButton from "@/components/public/jobs/SaveJobButton";
import { createServerSupabaseClient } from "@/lib/supabase/server";

type UserJobActionsProps = {
  jobId: string;
  isMobile?: boolean;
};

export default async function UserJobActions({
  jobId,
  isMobile = false,
}: UserJobActionsProps) {
  const supabase = await createServerSupabaseClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  let initialSaved = false;

  if (user) {
    const { data: savedJob } = await supabase
      .from("saved_jobs")
      .select("job_id")
      .eq("job_id", jobId)
      .eq("user_id", user.id)
      .maybeSingle();

    initialSaved = !!savedJob;
  }

  return (
    <SaveJobButton
      initialSaved={initialSaved}
      isLoggedIn={!!user}
      isMobile={isMobile}
      jobId={jobId}
    />
  );
}
