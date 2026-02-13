"use server";

import { redirect } from "next/navigation";

import { createServerSupabaseClient } from "@/lib/supabase/server";
import {
  ALLOWED_CATEGORY_VALUES,
  MAX_CATEGORIES_FOR_ALERTS,
} from "@/lib/constants/jobCategories";

export async function savePreferences(formData: FormData) {
  const categories = formData.getAll("categories") as string[];

  // 🔒 Validation (authoritative)
  if (!categories || categories.length === 0) {
    throw new Error("Please select at least one category");
  }

  if (categories.length > MAX_CATEGORIES_FOR_ALERTS) {
    throw new Error(
      `You can select up to ${MAX_CATEGORIES_FOR_ALERTS} categories`,
    );
  }

  const invalidCategories = categories.filter(
    (cat) => !ALLOWED_CATEGORY_VALUES.includes(cat),
  );

  if (invalidCategories.length > 0) {
    throw new Error("Invalid job category selected");
  }

  if (invalidCategories.length > 0) {
    throw new Error("Invalid job category selected");
  }

  const supabase = await createServerSupabaseClient();

  const {
    data: { user },
    error: authError,
  } = await supabase.auth.getUser();

  if (!user || authError) {
    throw new Error("Not authenticated");
  }

  // Upsert preferences
  const { error } = await supabase.from("user_preferences").upsert({
    user_id: user.id,
    categories,
    alert_frequency: "daily",
  });

  if (error) {
    // eslint-disable-next-line no-console
    console.log(error);
    throw new Error("Failed to save preferences");
  }

  redirect("/");
}
