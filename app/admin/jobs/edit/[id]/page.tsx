import { notFound } from "next/navigation";
import { Button } from "@heroui/button";

import CreateJobForm from "@/components/admin/CreateJobForm/CreateJobForm";
import { fetchDepartmentOptions } from "@/lib/departments/departments";
import {
  fetchMasterSectors,
  fetchMasterQualificationLevels,
  fetchMasterDegrees,
  fetchMasterSpecializations,
  fetchMasterFunctionalAreas,
  fetchMasterCertifications,
} from "@/lib/jobs/master";
import { createServerSupabaseClient } from "@/lib/supabase/server";
import { STATES } from "@/lib/constants/states";
import { GroupCriteria } from "@/types/job";

interface EditJobPageProps {
  params: Promise<{
    id: string;
  }>;
}

function formatToDateTimeLocal(
  dateString: string | null | undefined,
): string | null {
  if (!dateString) return null;
  try {
    const d = new Date(dateString);

    if (isNaN(d.getTime())) return null;
    const tzOffset = 5.5 * 60 * 60 * 1000; // India Standard Time (UTC+5:30) offset
    const localTime = new Date(d.getTime() + tzOffset);

    return localTime.toISOString().slice(0, 16);
  } catch {
    return null;
  }
}

export default async function EditJobPage({ params }: EditJobPageProps) {
  const { id } = await params;
  const supabase = await createServerSupabaseClient();

  // Fetch job
  const { data: job, error: jobError } = await supabase
    .from("jobs")
    .select("*")
    .eq("id", id)
    .maybeSingle();

  if (jobError || !job) {
    return notFound();
  }

  // Fetch eligibility criteria for this job
  const { data: criteriaRows, error: criteriaError } = await supabase
    .from("job_eligibility_criteria")
    .select("*")
    .eq("job_id", id);

  if (criteriaError) {
    console.error("Error fetching eligibility criteria:", criteriaError);
  }

  // Group eligibility criteria by group_id
  const groupsMap: Record<number, GroupCriteria[]> = {};
  const groupRoleMap: Record<number, string> = {};

  (criteriaRows || []).forEach((row) => {
    const gId = row.group_id;

    if (!groupsMap[gId]) {
      groupsMap[gId] = [];
      groupRoleMap[gId] = row.role_name || "";
    }
    groupsMap[gId].push({
      qualification_level_id: row.qualification_level_id
        ? String(row.qualification_level_id)
        : "",
      degree_id: row.degree_id ? String(row.degree_id) : "",
      specialization_id: row.specialization_id
        ? String(row.specialization_id)
        : "",
      functional_area_id: row.functional_area_id
        ? String(row.functional_area_id)
        : "",
      exp_years_required: row.exp_years_required
        ? String(row.exp_years_required)
        : "0",
      required_certification_ids: (row.required_certification_ids || []).map(
        String,
      ),
    });
  });

  const eligibilityCriteria = Object.keys(groupsMap)
    .sort((a, b) => Number(a) - Number(b))
    .map((gId) => ({
      role_name: groupRoleMap[Number(gId)] || "",
      requirements: groupsMap[Number(gId)],
    }));

  const stateObj = STATES.find((s) => s.id === job.state_id);
  const stateSlug = stateObj ? stateObj.slug : "all";

  const initialValues = {
    title: job.title,
    department_id: job.department_id,
    category: job.category,
    overview: job.overview,
    description: job.description,
    application_fee: job.application_fee,
    apply_url: job.apply_url,
    source_website: job.source_website,
    last_date: formatToDateTimeLocal(job.last_date),
    keywords: job.keywords || [],
    advertisement_url: job.advertisement_url,
    age_min: job.age_min,
    age_max_gen: job.age_max_gen,
    sector_id: job.sector_id,
    state_id: job.state_id,
    state: stateSlug,
    salary_min: job.salary_min,
    salary_max: job.salary_max,
    eligibility_criteria: JSON.stringify(eligibilityCriteria),
  };

  // Fetch form dependencies
  const departments = await fetchDepartmentOptions();
  const [
    sectors,
    qualificationLevels,
    degrees,
    specializations,
    functionalAreas,
    certifications,
  ] = await Promise.all([
    fetchMasterSectors(),
    fetchMasterQualificationLevels(),
    fetchMasterDegrees(),
    fetchMasterSpecializations(),
    fetchMasterFunctionalAreas(),
    fetchMasterCertifications(),
  ]);

  return (
    <div className="space-y-10">
      <div className="flex items-start justify-between">
        <div>
          <Button as="a" href="/admin/jobs" size="sm" variant="light">
            ← Back to Jobs
          </Button>

          <div className="flex items-center gap-x-2 mt-2">
            <h1 className="text-3xl font-bold">Edit Job Posting</h1>
          </div>
        </div>
      </div>

      <CreateJobForm
        certifications={certifications}
        degrees={degrees}
        departmentOptions={departments}
        functionalAreas={functionalAreas}
        initialValues={initialValues}
        jobId={id}
        qualificationLevels={qualificationLevels}
        sectors={sectors}
        specializations={specializations}
      />
    </div>
  );
}
