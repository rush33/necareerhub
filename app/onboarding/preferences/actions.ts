"use server";

import type { ActionResult } from "@/types/actions";

import { cookies } from "next/headers";

import { createServerSupabaseClient } from "@/lib/supabase/server";
import { supabaseAdmin } from "@/lib/supabase/admin";

export async function savePreferences(
  preferredSectorIds: number[],
): Promise<ActionResult> {
  // 🔒 Validation (authoritative)
  if (!preferredSectorIds || preferredSectorIds.length === 0) {
    return { error: "Please select at least one job category" };
  }

  if (preferredSectorIds.length > 3) {
    return { error: "You can select up to 3 sectors." };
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

    const userId = user.id;

    // Upsert preferences using preferred_sector_ids
    const { error: dbError } = await supabase.from("user_preferences").upsert({
      user_id: userId,
      preferred_sector_ids: preferredSectorIds,
      alert_frequency: "daily",
      updated_at: new Date().toISOString(),
    });

    if (dbError) {
      return { error: "Failed to save preferences. Please try again." };
    }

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

    const { error: adminError } = await supabaseAdmin.auth.admin.updateUserById(
      user.id,
      {
        app_metadata: { next_step: "experience" },
      },
    );

    if (adminError) {
      console.error("Failed to set next_step:", adminError);
    }

    return { success: true };
  } catch (err) {
    return { error: "An unexpected error occurred." };
  }
}
