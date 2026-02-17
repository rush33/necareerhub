"use server";

import slugify from "slugify";

import { mapJobToDb } from "@/lib/jobs/mappers";
import { JobPostingSchema } from "@/lib/jobs/schemas";
import { formatTelegramPost } from "@/lib/social/job-template";
import { sendTelegramMessage } from "@/lib/social/telegram";
import { supabaseAdmin } from "@/lib/supabase/admin";
import { parseJsonSafe } from "@/utils/helpers";

export async function createJobPosting(formData: FormData) {
  const generateShortId = () => Math.random().toString(36).substring(2, 6);
  const title = formData.get("title") as string;
  let slug = slugify(title, { lower: true, strict: true, trim: true });

  slug = `${slug}-${generateShortId()}`;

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
    source_website: formData.get("source_website"),
    last_date: formData.get("last_date"),
    keywords: (formData.get("keywords") as string)?.split(",") ?? [],
    advertisement_url: parseJsonSafe(formData.get("noticeLinks")),
  };

  const parsed = JobPostingSchema.safeParse(rawData);

  if (!parsed.success) {
    return {
      success: false,
      message: "Please fix the highlighted fields",
      fieldErrors: parsed.error.flatten().fieldErrors,
      values: rawData,
    };
  }

  const job = parsed.data;

  const { data, error } = await supabaseAdmin
    .from("jobs")
    .insert(mapJobToDb({ ...job, slug: slug }))
    .select(
      `
      id,
      title,
      slug,
      last_date,
      departments(name)
    `,
    )
    .single();

  if (error || !data) {
    return {
      success: false,
      message: error
        ? `Database Error: ${error.message}`
        : "Database returned no data.",
    };
  }

  const telegramJob = {
    title: data.title,
    lastDate: data.last_date,
    slug: data.slug,
    // @ts-expect-error: Supabase types infer array, but response is 1:1 object due to query structure
    departmentName: data.departments?.name ?? "NE Career Hub",
  };

  const message = formatTelegramPost(telegramJob);

  try {
    await sendTelegramMessage(message);
    // eslint-disable-next-line @typescript-eslint/no-unused-vars
  } catch (error) {
    // We swallow the Telegram error so the user still gets a "Success" message for the Job
    return {
      success: true,
      message: "Job saved, but Telegram post failed.",
    };
  }

  return {
    success: true,
    message: "Job published successfully",
    telegramPreview: message,
  };
}
