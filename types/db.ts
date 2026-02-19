import { Database } from "@/database.types";

import { Departments } from "./department";

export type AdvertisementsJson =
  Database["public"]["Tables"]["jobs"]["Row"]["advertisement_url"];

export type DbJob = Database["public"]["Tables"]["jobs"]["Row"];
export type DbJobInsert = Database["public"]["Tables"]["jobs"]["Insert"];
export type DbJobUpdate = Database["public"]["Tables"]["jobs"]["Update"];

export type DbDepartments = Database["public"]["Tables"]["departments"]["Row"];

export type DbJobWithDepartment = DbJob & {
  departments: Departments;
};

export type DbJobCardRow = {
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

export type DbSavedJobRow = {
  saved_at: string;
  jobs: DbJobCardRow | null;
};
