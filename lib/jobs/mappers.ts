import {
  AdvertisementsJson,
  DbJob,
  DbJobCardRow,
  DbJobWithDepartment,
} from "@/types/db";
import { JobCardProps, JobDetails } from "@/types/job";

import { AdvertisementsUrlSchema, JobFormValues } from "./schemas";

export function mapToJobCard(job: DbJobCardRow): JobCardProps {
  return {
    id: job.id,
    title: job.title,
    category: job.category,
    lastDate: job.last_date,
    keywords: job.keywords ?? [],
    departmentName: job.departments?.name ?? "",
    departmentLogo: job.departments?.image_url ?? "",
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
    keywords: data.keywords ?? [],
    createdAt: data.created_at,
    departmentName: data.departments?.name ?? "",
    departmentLogo: data.departments?.image_url ?? "",
    minQualification: data.min_qualification,
    state: data.state,
    subCategory: data.sub_category,
    applicationFee: data.application_fee,
  };
}

export function mapDbToJobDetails(row: DbJobWithDepartment): JobDetails {
  const advertisements = AdvertisementsUrlSchema.parse(row.advertisement_url);

  return {
    id: row.id,
    title: row.title,
    advertisementUrl: advertisements,
    category: row.category,
    overview: row.overview,
    description: row.description,
    applyUrl: row.apply_url,
    sourceWebsite: row.source_website,
    lastDate: row.last_date,
    keywords: row.keywords,
    createdAt: row.created_at,
    departmentName: row.departments.name,
    departmentLogo: row.departments.image_url,
    minQualification: row.min_qualification,
    applicationFee: row.application_fee,
    subCategory: row.sub_category,
    state: row.state,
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
