import {
  AdvertisementsJson,
  DbJobCardRow,
  DbJobDetails,
  DbJobInsert,
} from "@/types/db";
import {
  JobCardProps,
  JobDetails,
  JobPayload,
  LabelledLink,
} from "@/types/job";

export function mapToJobCard(job: DbJobCardRow): JobCardProps {
  return mapToJobCardWithAuth(job, { isLoggedIn: false });
}

export function mapToJobCardWithAuth(
  job: DbJobCardRow,
  { isLoggedIn, isSaved }: { isLoggedIn: boolean; isSaved?: boolean },
): JobCardProps {
  const dept = Array.isArray(job.departments)
    ? job.departments[0]
    : job.departments;

  const stateName = Array.isArray(job.states)
    ? job.states[0]?.name
    : job.states?.name;

  return {
    id: job.id,
    slug: job.slug,
    title: job.title,
    category: job.category,
    state: stateName ?? "All India",
    lastDate: job.last_date,
    isActive: job.is_active,
    isLoggedIn,
    isSaved:
      typeof isSaved === "boolean"
        ? isSaved
        : Array.isArray(job.saved_jobs)
          ? job.saved_jobs.length > 0
          : false,
    createdAt: job.created_at,
    departmentName: dept?.name ?? "",
    departmentLogo: dept?.image_url ?? "",
  };
}

export function mapJobDetails(data: DbJobDetails): JobDetails {
  const applyLinks = Array.isArray(data.apply_url)
    ? (data.apply_url as LabelledLink[])
    : [];
  const advertisementLinks = Array.isArray(data.advertisement_url)
    ? (data.advertisement_url as LabelledLink[])
    : [];

  const stateName = Array.isArray(data.states)
    ? data.states[0]?.name
    : data.states?.name;

  return {
    id: data.id,
    slug: data.slug,
    title: data.title,
    advertisementUrl: advertisementLinks,
    applyUrl: applyLinks,
    category: data.category,
    overview: data.overview,
    description: data.description,
    lastDate: data.last_date,
    sourceWebsite: data.source_website,
    createdAt: data.created_at,
    departmentName: data.departments?.name ?? "",
    departmentLogo: data.departments?.image_url ?? "",
    minQualification: data.min_qualification,
    state: data.state,
    subCategory: data.sub_category,
    isSaved: (data.saved_jobs?.length ?? 0) > 0,
    salaryMax: data.salary_max ?? undefined,
    salaryMin: data.salary_min ?? undefined,
  };
}

export function mapJobToDb(job: JobPayload): Omit<DbJobInsert, "id"> {
  return {
    title: job.title,
    category: job.category,
    overview: job.overview,
    description: job.description,
    last_date: job.last_date,
    advertisement_url: job.advertisement_url as AdvertisementsJson,
    source_website: job.source_website,
    keywords: job.keywords,
    department_id: job.department_id,
    created_at: new Date().toISOString(),
    is_active: true,
    application_fee: job.application_fee,
    slug: job.slug,
    apply_url: job.apply_url as AdvertisementsJson,
    salary_min: job.salary_min ?? null,
    salary_max: job.salary_max ?? null,
    sector_id: job.sector_id ?? null,
    age_min: job.age_min ?? null,
    age_max_gen: job.age_max_gen ?? null,
    state_id: job.state_id ?? null,
  };
}
