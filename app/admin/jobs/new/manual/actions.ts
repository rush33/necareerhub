"use server";

import slugify from "slugify";

import { mapJobToDb } from "@/lib/jobs/mappers";
import {
  JobPostingSchema,
  EligibilityCriteriaSchema,
} from "@/lib/jobs/schemas";
import { supabaseAdmin } from "@/lib/supabase/admin";
import { parseJsonSafe } from "@/utils/helpers";
import { CreateJobState } from "@/types/addjob";
import { STATES } from "@/lib/constants/states";

export async function createJobPosting(
  prevState: CreateJobState,
  formData: FormData,
): Promise<CreateJobState> {
  const generateShortId = () => Math.random().toString(36).substring(2, 6);
  const title = formData.get("title") as string;
  let slug = slugify(title, { lower: true, strict: true, trim: true });

  slug = `${slug}-${generateShortId()}`;
  const g = (key: string) => formData.get(key) as string | null;

  // Resolve state details from selected state slug
  const stateSlug = g("state") || "all";
  const stateObj = STATES.find((s) => s.slug === stateSlug);
  const resolvedStateId = stateObj ? stateObj.id : null;

  // Parse and validate eligibility criteria JSON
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

  // Insert job posting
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
      values: rawData,
    };
  }

  const jobId = data.id;

  // Insert eligibility criteria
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
        // Rollback inserted job by deleting it
        await supabaseAdmin.from("jobs").delete().eq("id", jobId);

        return {
          success: false,
          message: `Failed to insert job eligibility criteria: ${criteriaError.message}`,
          values: rawData,
        };
      }
    }
  }

  return {
    success: true,
    message: "Job published successfully",
  };
}
