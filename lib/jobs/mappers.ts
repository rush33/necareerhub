import { JobCardProps, JobDetails } from "@/types/job";

export function mapToJobCard(job: any): JobCardProps {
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
