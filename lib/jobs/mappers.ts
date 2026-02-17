import { AdvertisementsJson, DbJob, DbJobCardRow } from "@/types/db";
import { JobCardProps, JobDetails } from "@/types/job";

import { JobFormValues } from "./schemas";

export function mapToJobCard(job: DbJobCardRow): JobCardProps {
  const dept = Array.isArray(job.departments)
    ? job.departments[0]
    : job.departments;

  return {
    id: job.id,
    title: job.title,
    category: job.category,
    lastDate: job.last_date,
    departmentName: dept?.name ?? "",
    departmentLogo: dept?.image_url ?? "",
  };
}

export function mapJobDetails(data: any): JobDetails {
  return {
    id: data.id,
    title: data.title,
    advertisementUrl: data.advertisement_url,
    category: data.category,
    overview: data.overview,
    description: data.description,
    lastDate: data.last_date,
    applyUrl: data.apply_url,
    sourceWebsite: data.source_website,
    createdAt: data.created_at,
    departmentName: data.departments?.name ?? "",
    departmentLogo: data.departments?.image_url ?? "",
    minQualification: data.min_qualification,
    state: data.state,
    subCategory: data.sub_category,
    applicationFee: data.application_fee,
    isSaved: data.saved_jobs.length > 0,
  };
}

export function mapJobToDb(job: JobFormValues): Omit<DbJob, "id"> {
  return {
    ...job,
    advertisement_url: job.advertisement_url as AdvertisementsJson,
    created_at: new Date().toISOString(),
    is_active: true,
  };
}
