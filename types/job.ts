import { z } from "zod";

import { JobPostingSchema } from "@/lib/jobs/schemas";

export type FetchJobWithIdParams = {
  slug: string;
};

export type JobCategory = "GOVT" | "PSU" | "Banking";

export interface JobCardProps {
  id: string;
  isActive: boolean;
  isLoggedIn: boolean;
  isSaved: boolean;
  title: string;
  slug: string;
  category: string;
  state: string;
  lastDate: string;
  createdAt: string;
  departmentName: string;
  departmentLogo: string;
  roleName?: string | null;
}
export interface SavedJobItem {
  savedAt: string;
  job: JobCardProps;
}

export type SaveJobBtnProps = {
  isMobile?: boolean;
  saved: boolean;
  jobId: string;
  isLoggedIn: boolean;
};

export interface JobListingProps {
  jobs: JobCardProps[];
  hasMore: boolean;
  searchParams: JobSearchParams;
  expiringJobs: JobCardProps[];
  viewMode: "home" | "state" | "filtered";
  currentState?: string;
}

export interface ReelJob {
  id: string;
  title: string;
  slug: string;
  company: string | null;
  location: string | null;
  url: string | null;
  description: string | null;
}

export interface ReelWithJob {
  id: string;
  created_at: string;
  jobs: ReelJob;
}

export type LabelledLink = {
  label: string;
  url: string;
};

export type Advertisements = LabelledLink;
export type ApplyUrl = LabelledLink;

export interface JobDetailsProps {
  job: JobDetails;
  isLoggedIn: boolean;
}

export interface JobHeaderProps {
  title: string;
  category: string;
  overview: string;
  lastDate: string;
  createdAt: string;
  departmentName: string;
  departmentLogo: string;
  salaryMax?: number;
  salaryMin?: number;
  roleName?: string | null;
}

export type HomePageProps = {
  searchParams: Promise<JobSearchParams>;
};

export type JobsLayoutProps = {
  searchParams: JobSearchParams;
};

export type JobsResultProps = {
  searchParams: JobSearchParams;
  isGuest: boolean;
  initialViewMode: "home" | "state";
  currentState?: string;
};
export type JobSearchParams = {
  q?: string;
  state?: string;
  category?: string;
  qualification?: string;
  page?: string;
};

export type JobPageProps = {
  params: Promise<{ slug: string }>;
  searchParams?: Promise<{ role?: string }>;
};

export type StatePageProps = {
  params: Promise<{ stateSlug: string }>;
  searchParams: Promise<JobSearchParams>;
};

export type StateQualificationPageProps = {
  params: Promise<{ stateSlug: string; qualification: string }>;
  searchParams: Promise<JobSearchParams>;
};

export type JobCardActionsProps = {
  isLoggedIn: boolean;
  jobId: string;
  saved: boolean;
};

//for frontend
export interface JobDetails {
  id: string;
  slug: string;
  title: string;
  advertisementUrl: Advertisements[];
  applyUrl: ApplyUrl[];
  category: string;
  overview: string;
  description: string;
  sourceWebsite: string;
  lastDate: string;
  createdAt: string;
  departmentName: string;
  departmentLogo: string;
  minQualification: string;
  subCategory: string;
  state: string;
  isSaved: boolean;
  salaryMax?: number | null;
  salaryMin?: number | null;
  roleName?: string | null;
}

export type TelegramJob = {
  slug: string;
  title: string;
  state: string;
  minQualification: string;
  departmentName: string;
  lastDate: string;
};

export type CreateJobState = {
  success: boolean;
  message?: string;
  fieldErrors?: Record<string, string[]>;
  values?: Record<string, unknown>;
};

export type JobFormValues = z.infer<typeof JobPostingSchema>;

export type JobPayload = JobFormValues & {
  slug: string;
};

export type Location = {
  city: string;
  state: string;
  postalCode: string;
};

export type StateKey =
  | "assam"
  | "arunachal-pradesh"
  | "meghalaya"
  | "manipur"
  | "mizoram"
  | "nagaland"
  | "tripura"
  | "sikkim";

export type AuthState = boolean | null;

export type SessionUser = {
  id: string;
  name: string;
  avatar: string;
  role?: string;
} | null;

export type Cursor = {
  created_at: string;
  id: string;
  state?: string;
  excludeIds?: string[];
};

export interface JobEligibilityCriteria {
  id: string;
  job_id: string;
  group_id: number;
  qualification_level_id: number;
  degree_id: number | null;
  specialization_id: number | null;
  functional_area_id: number | null;
  exp_years_required: number;
  required_certification_ids: number[];
  created_at: string;
  updated_at: string;
  role_name: string | null;
}

export type GroupCriteria = {
  qualification_level_id: string;
  degree_id: string;
  specialization_id: string;
  functional_area_id: string;
  exp_years_required: string;
  required_certification_ids: string[];
};

export type ViewMode = "home" | "state" | "filtered";
