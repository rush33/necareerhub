"use server";

import type { ActionResult } from "@/types/actions";

import { createServerSupabaseClient } from "@/lib/supabase/server";
import { supabaseAdmin } from "@/lib/supabase/admin";

export async function saveContact(
  phone: string,
  agreedToTerms: boolean,
): Promise<ActionResult> {
  const cleanPhone = phone.replace(/\D/g, "");

  if (cleanPhone.length !== 10) {
    return { error: "Please enter a valid 10-digit phone number." };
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

    const { error: dbError } = await supabase.from("profiles").upsert({
      id: userId,
      email: session.user.email!,
      phone_number: cleanPhone,
      agreed_to_terms: agreedToTerms,
      updated_at: new Date().toISOString(),
    });

    if (dbError) {
      return { error: "Failed to save contact details. Please try again." };
    }

    const { data: isComplete, error } = await supabase.rpc(
      "is_onboarding_complete",
      {
        uid: userId,
      },
    );

    if (error || !isComplete) {
      return { error: "Please complete all onboarding steps first." };
    }

    const { error: adminError } = await supabaseAdmin.auth.admin.updateUserById(
      userId,
      {
        app_metadata: {
          onboarding_complete: true,
          next_step: null,
          job_recs_profile_status: "complete",
        },
      },
    );

    if (adminError) {
      console.error("Failed to set onboarding_complete:", adminError);

      return {
        error: "Contact saved, but finishing setup failed. Please try again.",
      };
    }

    return { success: true };
  } catch (err) {
    return { error: "An unexpected error occurred." };
  }
}
