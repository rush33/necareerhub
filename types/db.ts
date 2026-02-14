import { Database } from "@/database.types";

import { Departments } from "./department";

export type AdvertisementsJson =
  Database["public"]["Tables"]["jobs"]["Row"]["advertisement_url"];

export type DbJob = Database["public"]["Tables"]["jobs"]["Row"];
export type DbJobInsert = Database["public"]["Tables"]["jobs"]["Insert"];
export type DbJobUpdate = Database["public"]["Tables"]["jobs"]["Update"];

export type DbJobWithDepartment = DbJob & {
  departments: Departments;
};
