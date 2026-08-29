"use server";

import type { ActionResult } from "@/types/actions";

import { createServerSupabaseClient } from "@/lib/supabase/server";
import { supabaseAdmin } from "@/lib/supabase/admin";

export async function saveProfile(formData: FormData): Promise<ActionResult> {
  const name = formData.get("name")?.toString().trim();
  const stateId = formData.get("state_id")?.toString().trim();

  if (!name) return { error: "Name is required" };
  if (name.length < 2) return { error: "Please enter your full name" };
  if (name.length > 80) return { error: "Name is too long" };
  if (!stateId) return { error: "State is required" };

  const parsedStateId = parseInt(stateId);

  if (isNaN(parsedStateId)) return { error: "Invalid state selected" };

  try {
    const supabase = await createServerSupabaseClient();
    const {
      data: { session },
      error: authError,
    } = await supabase.auth.getSession();

    if (!session?.user || authError) {
      return { error: "Your session has expired. Please log in again." };
    }

    const user = session.user;

    const { error: dbError } = await supabase.from("profiles").upsert({
      id: user.id,
      email: user.email!,
      name,
      domicile_state_id: parsedStateId,
      updated_at: new Date().toISOString(),
    });

    if (dbError) return { error: "Failed to save profile. Please try again." };

    const { error: adminError } = await supabaseAdmin.auth.admin.updateUserById(
      user.id,
      {
        app_metadata: { next_step: "qualification" },
      },
    );

    if (adminError) {
      console.error("Failed to set next_step:", adminError);
    }

    return { success: true };
  } catch {
    return { error: "An unexpected error occurred." };
  }
}
