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
  sub_category?: string | null;
  state?: string | null;
  min_qualification?: string | null;
  overview?: string | null;
  description?: string | null;
  application_fee?: number | null;
  apply_url?: string | null;
  source_website?: string | null;
  last_date?: string | null;
  keywords?: string[];
  advertisement_url?: unknown;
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
