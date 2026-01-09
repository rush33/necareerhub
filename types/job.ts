export type JobCategory = "GOVT" | "PSU" | "Banking";

export interface JobCardProps {
  id: string,
  title: string;
  organization: string;
  category: JobCategory;
  lastDate: string;
  lastUpdated: string;
  logoSrc?: string;
  onSave?: () => void;
}

export interface JobListingProps {
  title: string,
}