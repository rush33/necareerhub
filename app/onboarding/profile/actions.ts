"use server";

import { redirect } from "next/navigation";

import { createServerSupabaseClient } from "@/lib/supabase/server";
import { getStateIdFromSlug } from "@/utils/helpers";

export async function saveProfile(formData: FormData) {
  const name = formData.get("name")?.toString().trim();
  const stateSlug = formData.get("state")?.toString().trim();

  if (!name) {
    throw new Error("Name is required");
  }

  if (name.length < 2) {
    throw new Error("Please enter your full name");
  }

  if (name.length > 80) {
    throw new Error("Name is too long");
  }

  if (!stateSlug) {
    return { error: "State is required" };
  }

  const stateId = getStateIdFromSlug(stateSlug);

  if (!stateId) {
    return { error: "Invalid state selected" };
  }

  try {
    const supabase = await createServerSupabaseClient();

    const {
      data: { user },
      error: authError,
    } = await supabase.auth.getUser();

    if (!user || authError || !user.email) {
      return { error: "Your session has expired. Please log in again." };
    }

    const { error: dbError } = await supabase.from("profiles").upsert({
      id: user.id,
      email: user.email,
      name,
      state_id: stateId,
    });

    if (dbError) {
      return { error: "Failed to save profile. Please try again." };
    }
    // eslint-disable-next-line @typescript-eslint/no-unused-vars
  } catch (err) {
    return { error: "An unexpected error occurred." };
  }

  // Go to next onboarding step
  redirect("/onboarding/preferences");
}
