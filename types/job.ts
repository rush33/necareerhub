export type FetchJobWithIdParams = {
  id: string;
};

export type JobCategory = "GOVT" | "PSU" | "Banking";

export interface JobCardProps {
  id: string;
  title: string;
  category: string;
  lastDate: string;
  keywords: string[];
  departmentName: string;
  departmentLogo: string;
}

export interface JobListingProps {
  jobs: JobCardProps[];
}

export type Advertisements = {
  label: string;
  url: string;
};

export interface JobDetailsProps {
  job: JobDetails;
}

export interface JobHeaderProps {
  title: string;
  category: string;
  overview: string;
  lastDate: string;
  createdAt: string;
  departmentName: string;
  departmentLogo: string;
  applicationFee: number;
}

export type HomePageProps = {
  searchParams: Promise<JobSearchParams>;
};

export type JobsLayoutProps = {
  searchParams: JobSearchParams;
};
export type JobSearchParams = {
  q?: string;
  state?: string;
  category?: string;
  qualification?: string;
};

export type JobPageProps = {
  params: Promise<{ id: string }>;
};

//backend logic
// export interface Job {
//   title: string;
//   department_id: string;
//   category: string;
//   sub_category: string;
//   state: string;
//   min_qualification: string;
//   overview: string;
//   description: string;
//   application_fee: number;
//   advertisement_url: Advertisements[];
//   source_website: string;
//   last_date: string;
//   keywords: string[];
//   apply_url: string;
//   is_active: boolean;
//   created_at: string;
// }

//for frontend
export interface JobDetails {
  id: string;
  title: string;
  advertisementUrl: Advertisements[];
  category: string;
  overview: string;
  description: string;
  applyUrl: string;
  sourceWebsite: string;
  lastDate: string;
  keywords: string[];
  createdAt: string;
  departmentName: string;
  departmentLogo: string;
  minQualification: string;
  applicationFee: number;
  subCategory: string;
  state: string;
}

export type TelegramJob = {
  id: string;
  title: string;
  departmentName: string;
  lastDate: string;
};

export type CreateJobState = {
  success: boolean;
  message?: string;
  fieldErrors?: Record<string, string[]>;
  values?: Record<string, unknown>;
};
