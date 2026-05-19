"use server";

import { redirect } from "next/navigation";
import { cookies } from "next/headers";

import { createServerSupabaseClient } from "@/lib/supabase/server";
import {
  ALLOWED_CATEGORY_VALUES,
  MAX_CATEGORIES_FOR_ALERTS,
} from "@/lib/constants/jobCategories";

export async function savePreferences(formData: FormData) {
  const categories = formData.getAll("categories") as string[];

  // 🔒 Validation (authoritative)
  if (!categories || categories.length === 0) {
    return { error: "Please select at least one category" };
  }

  if (categories.length > MAX_CATEGORIES_FOR_ALERTS) {
    return {
      error: `You can select up to ${MAX_CATEGORIES_FOR_ALERTS} categories`,
    };
  }

  const invalidCategories = categories.filter(
    (cat) => !ALLOWED_CATEGORY_VALUES.includes(cat),
  );

  if (invalidCategories.length > 0) {
    return { error: "Invalid job category selected" };
  }

  try {
    const supabase = await createServerSupabaseClient();

    const {
      data: { user },
      error: authError,
    } = await supabase.auth.getUser();

    if (!user || authError) {
      return { error: "Your session has expired. Please log in again." };
    }

    // Upsert preferences
    const { error: dbError } = await supabase.from("user_preferences").upsert({
      user_id: user.id,
      categories,
      alert_frequency: "daily",
    });

    if (dbError) {
      return { error: "Failed to save preferences. Please try again." };
    }
    await supabase.auth.updateUser({
      data: { onboarding_completed: true },
    });

    // Ensure nech-auth cookie is present so PublicShell shows auth state
    // immediately on redirect, without needing the Supabase fallback.
    const cookieStore = await cookies();

    cookieStore.set("nech-auth", "1", {
      path: "/",
      maxAge: 60 * 60 * 24 * 365,
      httpOnly: false,
      secure: process.env.NODE_ENV === "production",
      sameSite: "lax",
    });
    // eslint-disable-next-line @typescript-eslint/no-unused-vars
  } catch (err) {
    return { error: "An unexpected error occurred." };
  }

  redirect("/");
}
