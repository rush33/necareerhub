import { createServerSupabaseClient } from "@/lib/supabase/server";

import { queryDepartments } from "./queryDepartments";
import { mapToDepartmentCard, mapToSelectDepartment } from "./mappers";

export async function fetchDepartments() {
  const supabase = await createServerSupabaseClient();

  const { data, error } = await queryDepartments(supabase);

  if (error) {
    /* eslint-disable no-console */
    console.error(error);

    return [];
  }

  return data.map(mapToDepartmentCard);
}

export async function fetchDepartmentOptions() {
  const supabase = await createServerSupabaseClient();

  const { data, error } = await queryDepartments(supabase);

  if (error) {
    console.error(error);

    return [];
  }

  return data.map(mapToSelectDepartment);
}
