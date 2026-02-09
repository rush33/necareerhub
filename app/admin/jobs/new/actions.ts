/* eslint-disable no-console */
"use server";

import { JobPostingSchema } from "@/lib/jobs/schemas";
import { supabaseAdmin } from "@/utils/supabase/admin";

export async function createJobPosting(formData: FormData) {
  console.log("entered server action");
  const rawData = {
    title: formData.get("title"),
    department_id: formData.get("department_id"),
    category: formData.get("category"),
    sub_category: formData.get("sub_category"),
    state: formData.get("state"),
    min_qualification: formData.get("min_qualification"),
    overview: formData.get("overview"),
    description: formData.get("description"),
    application_fee: Number(formData.get("application_fee")),
    apply_url: formData.get("apply_url"),
    source_website: formData.get("source_website") || "",
    last_date: formData.get("last_date"),
    keywords: (formData.get("keywords") as string)
      .split(",")
      .map((k) => k.trim())
      .filter(Boolean),
    advertisement_url: JSON.parse(formData.get("noticeLinks") as string),
    is_active: true,
    created_at: new Date().toISOString(),
  };

  const parsed = JobPostingSchema.safeParse(rawData);

  console.log("final job", parsed);

  console.log("final job", parsed.data);

  if (!parsed.success) {
    return {
      success: false,
      errors: parsed.error.flatten().fieldErrors,
      values: rawData, // 🔑 send back values
    };
  }

  // DB insert here
  const job = parsed.data;
  // eslint-disable-next-line @typescript-eslint/no-unused-vars
  const { error } = await supabaseAdmin.from("jobs").insert({
    title: job.title,
    department_id: job.department_id,

    category: job.category,
    sub_category: job.sub_category,
    state: job.state,

    min_qualification: job.min_qualification,

    overview: job.overview,
    description: job.description,

    application_fee: job.application_fee,

    advertisement_url: job.advertisement_url, // JSONB
    source_website: job.source_website || null,

    last_date: job.last_date,

    keywords: job.keywords,

    apply_url: job.apply_url,

    is_active: job.is_active,
    created_at: job.created_at,
  });

  // if (error) throw error;
  console.log("✅ Job created:", job.title);

  return { success: true };
}
