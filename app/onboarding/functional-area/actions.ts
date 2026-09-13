"use server";

import type { ActionResult } from "@/types/actions";

import { createServerSupabaseClient } from "@/lib/supabase/server";
import { supabaseAdmin } from "@/lib/supabase/admin";

export async function saveFunctionalArea(
  years: number,
  functionalAreaId: number,
): Promise<ActionResult> {
  // Validate integer and range
  if (!Number.isInteger(years) || years < 0 || years > 40) {
    return {
      error: "Years of experience must be a whole number between 0 and 40.",
    };
  }

  try {
    const supabase = await createServerSupabaseClient();
    const {
      data: { session },
      error: authError,
    } = await supabase.auth.getSession();

    if (authError || !session?.user) {
      return { error: "Your session has expired. Please log in again." };
    }

    const userId = session.user.id;

    // 1. Clear out previous experience entries for this user entirely to prevent duplicates
    const { error: deleteError } = await supabase
      .from("user_experiences")
      .delete()
      .eq("user_id", userId);

    if (deleteError) {
      return { error: "Failed to update experience. Please try again." };
    }

    // 2. Insert the new experience record
    const { error: insertError } = await supabase
      .from("user_experiences")
      .insert({
        user_id: userId,
        exp_years: years,
        functional_area_id: functionalAreaId,
      });

    if (insertError) {
      return { error: "Failed to save experience. Please try again." };
    }

    const { error: adminError } = await supabaseAdmin.auth.admin.updateUserById(
      userId,
      {
        app_metadata: { next_step: "contact" },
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
