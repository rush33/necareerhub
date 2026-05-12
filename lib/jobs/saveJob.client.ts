import * as Sentry from "@sentry/nextjs";

import { createClient } from "../supabase/client";
import { createPublicServerClient } from "../supabase/public-server";

export async function toggleSaveJob(
  jobId: string,
  isSaved: boolean,
): Promise<boolean> {
  const supabase = createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) return isSaved;

  Sentry.addBreadcrumb({
    category: "jobs",
    message: isSaved ? "User unsaved job" : "User saved job",
    level: "info",
    data: {
      job_id: jobId,
      user_id: user.id,
      previous_state: isSaved,
    },
  });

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
    Sentry.captureException(error, {
      tags: {
        feature: "save_job",
        operation: isSaved ? "unsave_job" : "save_job",
      },
      extra: {
        job_id: jobId,
        user_id: user.id,
      },
    });

    return isSaved;
  }

  return !isSaved;
}

export async function getJobForOG(slug: string) {
  const supabase = createPublicServerClient();
  const { data } = await supabase
    .from("jobs")
    .select(
      `
      title,
      last_date,
      departments(image_url)
    `,
    )
    .eq("slug", slug)
    .single();

  if (!data) return null;

  return {
    title: data.title,
    last_date: data.last_date,
    // department_logo: data.departments?.[0]?.image_url ?? "",
  };
}
