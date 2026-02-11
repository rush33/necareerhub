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

export interface Advertisements {
  label: string;
  url: string;
}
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
