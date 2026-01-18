export type JobCategory = "GOVT" | "PSU" | "Banking";

export interface JobCardProps {
  id: string;
  title: string;
  category: string;
  lastDate: string;
  keywords: string[];
  createdAt: string;
  departmentName: string;
  departmentLogo: string;
}

export interface JobListingProps {
  title: string;
  jobs: JobCardProps[];
}
