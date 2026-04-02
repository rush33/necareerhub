"use server";

import slugify from "slugify";

import { mapJobToDb } from "@/lib/jobs/mappers";
import { JobPostingSchema } from "@/lib/jobs/schemas";
import { formatTelegramPost } from "@/lib/social/job-template";
import { sendTelegramMessage } from "@/lib/social/telegram";
import { supabaseAdmin } from "@/lib/supabase/admin";
import { getQualificationRank, parseJsonSafe } from "@/utils/helpers";
import { CreateJobState } from "@/types/addjob";
import { pingGoogleIndexingAPI } from "@/lib/social/indexing";

export async function createJobPosting(
  prevState: CreateJobState,
  formData: FormData,
): Promise<CreateJobState> {
  const generateShortId = () => Math.random().toString(36).substring(2, 6);
  const title = formData.get("title") as string;
  const selectedQualification =
    (formData.get("min_qualification") as string) || "";
  let slug = slugify(title, { lower: true, strict: true, trim: true });

  slug = `${slug}-${generateShortId()}`;
  const g = (key: string) => formData.get(key) as string | null;

  const rawData = {
    title: g("title"),
    department_id: g("department_id"),
    category: g("category"),
    sub_category: g("sub_category"),
    state: g("state"),
    min_qualification: selectedQualification,
    min_qualification_rank: getQualificationRank(selectedQualification),
    overview: g("overview"),
    description: g("description"),
    application_fee: Number(g("application_fee")),
    apply_url: parseJsonSafe(g("apply_url")),
    source_website: g("source_website"),
    last_date: g("last_date"),
    keywords: (g("keywords") as string)?.split(",") ?? [],
    advertisement_url: parseJsonSafe(g("noticeLinks")),
    salary_min: g("salary_min") ? Number(g("salary_min")) : undefined,
    salary_max: g("salary_max") ? Number(g("salary_max")) : undefined,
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

  const job = {
    ...parsed.data,
    last_date: new Date(
      `${parsed.data.last_date.replace(" ", "T")}+05:30`,
    ).toISOString(),
  };

  const { data, error } = await supabaseAdmin
    .from("jobs")
    .insert(mapJobToDb({ ...job, slug: slug }))
    .select(
      `
      id,
      title,
      slug,
      last_date,
      state,
      min_qualification,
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

  if (data?.slug) {
    const fullUrl = `${process.env.NEXT_PUBLIC_SITE_URL}/job/${data.slug}`;

    pingGoogleIndexingAPI(fullUrl, "URL_UPDATED");
  }

  const telegramJob = {
    title: data.title,
    lastDate: data.last_date,
    state: data.state,
    minQualification: data.min_qualification,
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
    // telegramPreview: message,
  };
}
