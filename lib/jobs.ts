import { createClient } from "@/utils/supabase/server";
import { JobCardProps } from "@/types/job";

export async function fetchAllJobs(): Promise<JobCardProps[]> {
  const supabase = await createClient();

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
      createdAt: job.created_at,
      departmentName: job.departments.name ?? "",
      departmentLogo: job.departments.image_url ?? "",
    };
  });

  return cleanJobs;
}
