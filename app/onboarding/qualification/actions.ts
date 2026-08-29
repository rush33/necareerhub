"use server";

import type { ActionResult } from "@/types/actions";

import { createServerSupabaseClient } from "@/lib/supabase/server";
import { supabaseAdmin } from "@/lib/supabase/admin";

export type SaveQualificationInput = {
  qualification_level_id: number;
  degree_id: number;
  specialization_id: number | null;
};

export async function saveQualifications(
  qualificationsList: SaveQualificationInput[],
): Promise<ActionResult> {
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

    // 1. Clear out previous entries for this user entirely
    const { error: deleteError } = await supabase
      .from("user_qualifications")
      .delete()
      .eq("user_id", userId);

    if (deleteError) {
      return { error: "Failed to update qualifications. Please try again." };
    }

    if (qualificationsList.length === 0) return { success: true };

    // 2. Prepare and map the fresh list
    const inserts = qualificationsList.map((q) => ({
      user_id: userId,
      qualification_level_id: q.qualification_level_id,
      degree_id: q.degree_id,
      specialization_id: q.specialization_id,
      updated_at: new Date().toISOString(),
    }));

    // 3. Bulk insert everything cleanly
    const { error: insertError } = await supabase
      .from("user_qualifications")
      .insert(inserts);

    if (insertError) {
      return { error: "Failed to save qualifications. Please try again." };
    }

    const { error: adminError } = await supabaseAdmin.auth.admin.updateUserById(
      userId,
      {
        app_metadata: { next_step: "identity" },
      },
    );

    if (adminError) {
      console.error("Failed to set next_step:", adminError);
    }

    return { success: true };
  } catch (err) {
    console.error(err);

    return { error: "An unexpected error occurred." };
  }
}
