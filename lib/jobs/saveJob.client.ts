import { createClient } from "../supabase/client";

export async function toggleSaveJob(
  jobId: string,
  isSaved: boolean,
): Promise<boolean> {
  const supabase = createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  let error = null;

  if (isSaved) {
    const res = await supabase.from("saved_jobs").delete().eq("job_id", jobId);

    error = res.error;
  } else {
    const res = await supabase
      .from("saved_jobs")
      .insert({ job_id: jobId, user_id: user?.id });

    error = res.error;

    if (error?.code === "23505") return true;
  }

  if (error) {
    return isSaved;
  }

  return !isSaved;
}
