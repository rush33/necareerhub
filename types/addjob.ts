export type JobFormSectionProps = {
  fieldErrors?: FieldErrors;
  values?: JobFormValues;
};

export type JobDetailsSectionProps = JobFormSectionProps & {
  departmentOptions: DepartmentSelect;
};

export type DepartmentSelect = {
  key: string;
  label: string;
}[];

export type ApplyUrlEntry = {
  id: string;
  label: string;
  url: string;
};

export type FieldErrors = Partial<Record<string, string[]>>;

export type JobFormValues = {
  title?: string | null;
  department_id?: string | null;
  category?: string | null;
  overview?: string | null;
  description?: string | null;
  application_fee?: number | null;
  apply_url?: string | null;
  source_website?: string | null;
  last_date?: string | null;
  keywords?: string[];
  advertisement_url?: unknown;
  age_min?: number | null;
  age_max_gen?: number | null;
  sector_id?: number | null;
  state_id?: number | null;
  eligibility_criteria?: string | null;
  salary_min?: number | null;
  salary_max?: number | null;
  state?: string | null;
};

export type CreateJobState = {
  success: boolean;
  message: string;
  fieldErrors?: FieldErrors;
  values?: JobFormValues;
  telegramPreview?: string;
};

export type ErrorBannerProps = {
  state: CreateJobState;
};
