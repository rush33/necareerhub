"use server";

import { revalidatePath } from "next/cache";

import { createServerSupabaseClient } from "@/lib/supabase/server";

import { mapJobToDb } from "@/lib/jobs/mappers";
import {
  JobPostingSchema,
  EligibilityCriteriaSchema,
} from "@/lib/jobs/schemas";
import { parseJsonSafe } from "@/utils/helpers";
import { CreateJobState } from "@/types/addjob";
import { STATES } from "@/lib/constants/states";
import { supabaseAdmin } from "@/lib/supabase/admin";

async function verifyAdmin() {
  const supabase = await createServerSupabaseClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) {
    throw new Error("Unauthorized");
  }

  const { data: profile } = await supabase
    .from("profiles")
    .select("role")
    .eq("id", user.id)
    .single();

  if (!profile || profile.role !== "admin") {
    throw new Error("Unauthorized");
  }

  return supabase;
}

export async function toggleJobActiveStatus(jobId: string, isActive: boolean) {
  const supabase = await verifyAdmin();

  const { error } = await supabase
    .from("jobs")
    .update({ is_active: isActive })
    .eq("id", jobId);

  if (error) {
    throw new Error(error.message);
  }

  revalidatePath("/admin/jobs");
}

export async function deleteJobPosting(jobId: string) {
  try {
    await verifyAdmin();
  } catch (err: any) {
    throw new Error("Unauthorized");
  }

  // Delete from job_eligibility_criteria
  const { error: criteriaError } = await (supabaseAdmin as any)
    .from("job_eligibility_criteria")
    .delete()
    .eq("job_id", jobId);
  if (criteriaError) throw new Error(`Failed to delete eligibility criteria: ${criteriaError.message}`);

  // Delete from saved_jobs
  const { error: savedError } = await supabaseAdmin
    .from("saved_jobs")
    .delete()
    .eq("job_id", jobId);
  if (savedError) throw new Error(`Failed to delete saved job links: ${savedError.message}`);

  // Delete from notifications
  const { error: notifError } = await supabaseAdmin
    .from("notifications")
    .delete()
    .eq("job_id", jobId);
  if (notifError) throw new Error(`Failed to delete notifications: ${notifError.message}`);

  // Delete from ig_reels
  const { error: reelsError } = await supabaseAdmin
    .from("ig_reels")
    .delete()
    .eq("job_id", jobId);
  if (reelsError) throw new Error(`Failed to delete linked reels: ${reelsError.message}`);

  // Delete the parent job record
  const { error: jobError } = await supabaseAdmin
    .from("jobs")
    .delete()
    .eq("id", jobId);

  if (jobError) {
    throw new Error(`Failed to delete job posting: ${jobError.message}`);
  }

  revalidatePath("/admin/jobs");
}

export async function updateJobPosting(
  jobId: string,
  prevState: CreateJobState,
  formData: FormData,
): Promise<CreateJobState> {
  let supabase;
  try {
    supabase = await verifyAdmin();
  } catch (err: any) {
    return {
      success: false,
      message: "Unauthorized",
    };
  }

  const { data: existingJob, error: existingJobError } = await supabaseAdmin
    .from("jobs")
    .select("slug")
    .eq("id", jobId)
    .single();

  if (existingJobError || !existingJob) {
    return {
      success: false,
      message: `Failed to find job to edit: ${existingJobError?.message || "Not found"}`,
    };
  }

  const g = (key: string) => formData.get(key) as string | null;

  const stateSlug = g("state") || "all";
  const stateObj = STATES.find((s) => s.slug === stateSlug);
  const resolvedStateId = stateObj ? stateObj.id : null;

  const eligibilityCriteriaJson = g("eligibility_criteria");
  let eligibilityCriteria: any = [];

  if (eligibilityCriteriaJson) {
    try {
      eligibilityCriteria = JSON.parse(eligibilityCriteriaJson);
    } catch (e) {
      return {
        success: false,
        message: "Invalid eligibility criteria format.",
      };
    }
  }

  const parsedCriteria =
    EligibilityCriteriaSchema.safeParse(eligibilityCriteria);

  if (!parsedCriteria.success) {
    const errorMsg = parsedCriteria.error.issues
      .map((err) => {
        const path = err.path.join(" -> ");

        return `${path ? `[${path}] ` : ""}${err.message}`;
      })
      .join(", ");

    return {
      success: false,
      message: `Eligibility Criteria validation failed: ${errorMsg}`,
    };
  }

  const rawData = {
    title: g("title"),
    department_id: g("department_id"),
    category: g("category"),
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
    age_min: g("age_min") ? Number(g("age_min")) : undefined,
    age_max_gen: g("age_max_gen") ? Number(g("age_max_gen")) : undefined,
    sector_id: g("sector_id") ? Number(g("sector_id")) : undefined,
    state_id: resolvedStateId,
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

  const dbJobData = mapJobToDb({ ...job, slug: existingJob.slug });
  const { slug: _slug, created_at: _created, is_active: _active, ...updatableJobData } = dbJobData;

  const { error: updateError } = await supabaseAdmin
    .from("jobs")
    .update(updatableJobData)
    .eq("id", jobId);

  if (updateError) {
    return {
      success: false,
      message: `Database Error: ${updateError.message}`,
      values: rawData,
    };
  }

  const { error: deleteCriteriaError } = await (supabaseAdmin as any)
    .from("job_eligibility_criteria")
    .delete()
    .eq("job_id", jobId);

  if (deleteCriteriaError) {
    return {
      success: false,
      message: `Failed to clear old eligibility criteria: ${deleteCriteriaError.message}`,
      values: rawData,
    };
  }

  if (parsedCriteria.data && parsedCriteria.data.length > 0) {
    const criteriaInsertRows: any[] = [];

    parsedCriteria.data.forEach((group, groupIdx) => {
      const groupId = groupIdx + 1;
      const roleName = group.role_name?.trim() || null;

      group.requirements.forEach((req) => {
        criteriaInsertRows.push({
          job_id: jobId,
          group_id: groupId,
          role_name: roleName,
          qualification_level_id: req.qualification_level_id,
          degree_id: req.degree_id || null,
          specialization_id: req.specialization_id || null,
          functional_area_id: req.functional_area_id || null,
          exp_years_required: req.exp_years_required || 0,
          required_certification_ids: req.required_certification_ids || [],
        });
      });
    });

    if (criteriaInsertRows.length > 0) {
      const { error: criteriaError } = await (supabaseAdmin as any)
        .from("job_eligibility_criteria")
        .insert(criteriaInsertRows);

      if (criteriaError) {
        return {
          success: false,
          message: `Failed to insert job eligibility criteria: ${criteriaError.message}`,
          values: rawData,
        };
      }
    }
  }

  revalidatePath("/admin/jobs");
  revalidatePath(`/job/${existingJob.slug}`);

  return {
    success: true,
    message: "Job updated successfully",
    values: {
      ...rawData,
      state: stateSlug,
      eligibility_criteria: eligibilityCriteriaJson,
    },
  };
}
