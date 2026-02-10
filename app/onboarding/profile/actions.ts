"use server";

import { redirect } from "next/navigation";

import { createServerSupabaseClient } from "@/lib/supabase/server";

export async function saveProfile(formData: FormData) {
  const name = formData.get("name")?.toString().trim();

  if (!name) {
    throw new Error("Name is required");
  }

  if (name.length < 2) {
    throw new Error("Please enter your full name");
  }

  if (name.length > 80) {
    throw new Error("Name is too long");
  }

  const supabase = await createServerSupabaseClient();

  // Get authenticated user
  const {
    data: { user },
    error: authError,
  } = await supabase.auth.getUser();

  if (!user || authError) {
    throw new Error("Not authenticated");
  }

  if (!user.email) {
    throw new Error("Authenticated user has no email");
  }

  // Upsert profile
  const { error } = await supabase.from("profiles").upsert({
    id: user.id,
    email: user.email,
    name,
  });

  if (error) {
    throw new Error("Failed to save profile");
  }

  // Go to next onboarding step
  redirect("/onboarding/preferences");
}
