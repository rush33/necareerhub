import { Database } from "@/database.types";

export type AdvertisementsJson =
  Database["public"]["Tables"]["jobs"]["Row"]["advertisement_url"];
export type ApplyUrlsJson =
  Database["public"]["Tables"]["jobs"]["Row"]["apply_url"];

export type DbJob = Database["public"]["Tables"]["jobs"]["Row"];
export type DbJobInsert = Database["public"]["Tables"]["jobs"]["Insert"];
export type DbJobUpdate = Database["public"]["Tables"]["jobs"]["Update"];

export type DbDepartments = Database["public"]["Tables"]["departments"]["Row"];

export type DbJobCardRow = {
  id: string;
  slug: string;
  title: string;
  category: string;
  state: string;
  last_date: string;
  created_at: string;
  is_active: boolean;
  departments: {
    name: string;
    image_url: string;
  } | null;
  saved_jobs?: { job_id: string; user_id?: string }[];
};

export type DbSavedJobRow = {
  saved_at: string;
  jobs: DbJobCardRow | null;
};

export type DbJobRow = {
  id: string;
  slug: string;
  title: string;
  category: string;
  last_date: string;
  created_at: string;
  is_active: boolean;
  departments: {
    name: string;
    image_url: string;
  } | null;
};

export type DbJobDetails = {
  id: string;
  slug: string;
  title: string;
  category: string;
  overview: string;
  description: string;
  last_date: string;
  apply_url: ApplyUrlsJson;
  advertisement_url: AdvertisementsJson;
  source_website: string;
  created_at: string;
  department_id?: string;
  keywords?: string[];
  application_fee: number;
  min_qualification: string;
  salary_max?: number | null;
  salary_min?: number | null;
  state: string;
  sub_category: string;
  departments?: {
    name: string;
    image_url: string;
  } | null;
  saved_jobs?: { job_id: string }[];
};

export type DbReelJobRow = {
  id: string;
  created_at: string;
  jobs:
    | {
        id: string;
        title: string | null;
        slug: string | null;
        company: string | null;
        location: string | null;
        url: string | null;
        description: string | null;
      }
    | {
        id: string;
        title: string | null;
        slug: string | null;
        company: string | null;
        location: string | null;
        url: string | null;
        description: string | null;
      }[]
    | null;
};
