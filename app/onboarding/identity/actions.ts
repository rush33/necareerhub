"use server";

import type { ActionResult } from "@/types/actions";

import { createServerSupabaseClient } from "@/lib/supabase/server";
import { supabaseAdmin } from "@/lib/supabase/admin";

function isValidDateString(dateString: string) {
  const parsed = new Date(dateString);

  return !Number.isNaN(parsed.getTime());
}

export async function saveIdentity(
  categoryId: number,
  dobString: string,
): Promise<ActionResult> {
  if (!isValidDateString(dobString)) {
    return {
      error: "Invalid date of birth provided.",
    };
  }

  try {
    const supabase = await createServerSupabaseClient();

    const {
      data: { session },
      error: sessionError,
    } = await supabase.auth.getSession();

    if (sessionError || !session?.user) {
      return {
        error: "Your session has expired. Please log in again.",
      };
    }

    const user = session.user;

    const { error: upsertError } = await supabase.from("profiles").upsert({
      id: user.id,
      email: user.email!,
      category_id: categoryId,
      date_of_birth: dobString,
      updated_at: new Date().toISOString(),
    });

    if (upsertError) {
      return {
        error: "Failed to save identity details. Please try again.",
      };
    }

    const { error: adminError } = await supabaseAdmin.auth.admin.updateUserById(
      user.id,
      {
        app_metadata: { next_step: "certifications" },
      },
    );

    if (adminError) {
      console.error("Failed to set next_step:", adminError);
    }

    return {
      success: true,
    };
  } catch {
    return {
      error: "An unexpected error occurred.",
    };
  }
}
