"use server";

import type { ActionResult } from "@/types/actions";

import { createServerSupabaseClient } from "@/lib/supabase/server";
import { supabaseAdmin } from "@/lib/supabase/admin";

export async function saveCertifications(
  certificationIds: number[],
): Promise<ActionResult> {
  console.log(
    "Server-side: [saveCertifications] Server action invoked with certificationIds:",
    certificationIds,
  );

  try {
    const supabase = await createServerSupabaseClient();
    const {
      data: { session },
      error: authError,
    } = await supabase.auth.getSession();

    if (!session?.user || authError) {
      console.error(
        "Server-side: [saveCertifications] Session expired or invalid:",
        authError,
      );

      return { error: "Your session has expired. Please log in again." };
    }

    const userId = session.user.id;

    console.log(
      "Server-side: [saveCertifications] Authenticated user ID:",
      userId,
    );

    console.log(
      "Server-side: [saveCertifications] Executing upsert to profiles table...",
    );
    const { error: dbError } = await supabase.from("profiles").upsert({
      id: userId,
      email: session.user.email!,
      certification_ids: certificationIds,
      updated_at: new Date().toISOString(),
    });

    if (dbError) {
      console.error(
        "Server-side: [saveCertifications] Database error during upsert:",
        dbError,
      );

      return { error: "Failed to save certifications. Please try again." };
    }

    console.log(
      "Server-side: [saveCertifications] Certifications successfully saved!",
    );

    const { error: adminError } = await supabaseAdmin.auth.admin.updateUserById(
      userId,
      {
        app_metadata: { next_step: "preferences" },
      },
    );

    if (adminError) {
      console.error("Failed to set next_step:", adminError);
    }

    return { success: true };
  } catch (err) {
    console.error(
      "Server-side: [saveCertifications] Unexpected exception caught:",
      err,
    );

    return { error: "An unexpected error occurred." };
  }
}
