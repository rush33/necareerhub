import { createServerSupabaseClient } from "@/lib/supabase/server";

export async function fetchMasterSectors() {
  const supabase = await createServerSupabaseClient();
  const { data, error } = await (supabase as any)
    .from("master_sectors")
    .select("id, name")
    .order("name");

  if (error) {
    console.error("Error fetching master sectors:", error);

    return [];
  }

  return data || [];
}

export async function fetchMasterQualificationLevels() {
  const supabase = await createServerSupabaseClient();
  const { data, error } = await (supabase as any)
    .from("master_qualification_levels")
    .select("id, name")
    .order("id");

  if (error) {
    console.error("Error fetching master qualification levels:", error);

    return [];
  }

  return data || [];
}

export async function fetchMasterDegrees() {
  const supabase = await createServerSupabaseClient();
  const { data, error } = await (supabase as any)
    .from("master_degrees")
    .select("id, name, qualification_level_id")
    .order("name");

  if (error) {
    console.error("Error fetching master degrees:", error);

    return [];
  }

  return data || [];
}

export async function fetchMasterSpecializations() {
  const supabase = await createServerSupabaseClient();
  const { data, error } = await (supabase as any)
    .from("master_specializations")
    .select("id, name, degree_id")
    .order("name");

  if (error) {
    console.error("Error fetching master specializations:", error);

    return [];
  }

  return data || [];
}

export async function fetchMasterFunctionalAreas() {
  const supabase = await createServerSupabaseClient();
  const { data, error } = await (supabase as any)
    .from("master_functional_areas")
    .select("id, name")
    .order("name");

  if (error) {
    console.error("Error fetching master functional areas:", error);

    return [];
  }

  return data || [];
}

export async function fetchMasterCertifications() {
  const supabase = await createServerSupabaseClient();
  const { data, error } = await (supabase as any)
    .from("master_certifications")
    .select("id, name")
    .order("name");

  if (error) {
    console.error("Error fetching master certifications:", error);

    return [];
  }

  return data || [];
}
