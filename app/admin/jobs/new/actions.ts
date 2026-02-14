/* eslint-disable no-console */
"use server";

import { mapJobToDb } from "@/lib/jobs/mappers";
import { JobPostingSchema } from "@/lib/jobs/schemas";
import { formatTelegramPost } from "@/lib/social/job-template";
import { sendTelegramMessage } from "@/lib/social/telegram";
import { supabaseAdmin } from "@/lib/supabase/admin";
import { parseJsonSafe } from "@/utils/helpers";

export async function createJobPosting(formData: FormData) {
  console.log("🚀 [ACTION START] createJobPosting invoked");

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

  // LOG 1: Check what came from the form
  console.log("📦 [DATA] Parsed Raw Data:", JSON.stringify(rawData, null, 2));

  const parsed = JobPostingSchema.safeParse(rawData);

  if (!parsed.success) {
    // LOG 2: Check validation errors
    console.error(
      "❌ [VALIDATION FAIL] Zod Errors:",
      JSON.stringify(parsed.error.flatten().fieldErrors, null, 2),
    );

    return {
      success: false,
      message: "Please fix the highlighted fields",
      fieldErrors: parsed.error.flatten().fieldErrors,
      values: rawData,
    };
  }

  const job = parsed.data;

  console.log("✅ [VALIDATION OK] Payload valid. Inserting to DB...");

  // LOG 3: Inspect the mapped payload (Use 'any' cast in console only to avoid TS noise)
  try {
    console.log(
      "💾 [DB PAYLOAD] Sending:",
      JSON.stringify(mapJobToDb(job), null, 2),
    );
  } catch (e) {
    console.warn("⚠️ [LOG WARNING] Could not stringify payload:", e);
  }

  const { data, error } = await supabaseAdmin
    .from("jobs")
    .insert(mapJobToDb(job))
    .select(
      `
      id,
      title,
      last_date,
      departments(name)
    `,
    )
    .single();

  if (error) {
    // LOG 4: Check exact DB error
    console.error(
      "❌ [DB ERROR] Supabase response:",
      JSON.stringify(error, null, 2),
    );

    return {
      success: false,
      message: "Database refused to cooperate. Try again.",
    };
  }

  if (!data) {
    console.error("❌ [DB ERROR] Insert succeeded but returned no data.");

    return {
      success: false,
      message: "Database refused to cooperate. Try again.",
    };
  }

  console.log("✅ [DB SUCCESS] Job ID created:", data.id);

  const telegramJob = {
    id: data.id,
    title: data.title,
    lastDate: data.last_date,
    // @ts-ignore: Keep your existing logic, ignoring TS checks for logging purposes
    departmentName: data.departments?.[0]?.name ?? "NE Career Hub",
  };

  const message = formatTelegramPost(telegramJob);

  console.log("📢 [TELEGRAM] Message Preview:", message);

  try {
    await sendTelegramMessage(message);
    console.log("✅ [TELEGRAM] Message sent.");
  } catch (error) {
    console.error("⚠️ [TELEGRAM FAIL] Error:", error);

    return {
      success: true,
      message: "Job saved but Telegram post failed",
    };
  }

  return {
    success: true,
    message: "Job published successfully",
    telegramPreview: message,
  };
}
