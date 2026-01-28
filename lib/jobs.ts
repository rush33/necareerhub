import { createServerSupabaseClient } from "@/utils/supabase/server";
import { FetchJobWithIdParams, JobCardProps, JobDetails } from "@/types/job";

export async function fetchAllJobs(): Promise<JobCardProps[]> {
  const supabase = await createServerSupabaseClient();

  const { data, error } = await supabase
    .from("jobs")
    .select(
      `
      id,
      title,
      category,
      last_date,
      keywords,
      created_at,
      is_active,
      departments (
        name,
        image_url 
      )
    `,
    )
    .eq("is_active", true)
    .order("created_at", { ascending: false });

  if (error) {
    console.error("Error fetching jobs:", error);
    return [];
  }

  const cleanJobs: JobCardProps[] = data.map((job) => {
    return {
      id: job.id,
      title: job.title,
      category: job.category,
      lastDate: job.last_date,
      keywords: job.keywords || [],
      departmentName: job.departments.name ?? "",
      departmentLogo: job.departments.image_url ?? "",
    };
  });

  return cleanJobs;
}

export async function fetchJobById({
  id,
}: FetchJobWithIdParams): Promise<JobDetails | null> {
  const supabase = await createServerSupabaseClient();

  const { data, error } = await supabase
    .from("jobs")
    .select(
      `id,
      title,
      category,
      overview,
      description,
      last_date,
      apply_url,
      advertisement_url,
      source_website,
      keywords,
      created_at,
      is_active,
      sub_category,
      min_qualification,
      state,
      departments (
        name,
        image_url
      )`,
    )
    .eq("id", id)
    .single();

  if (error) {
    console.error("Error fetching job:", error);
    return null;
  }

  if (!data) return null;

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
  };
}
