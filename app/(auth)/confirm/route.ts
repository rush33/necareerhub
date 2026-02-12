import { NextRequest, NextResponse } from "next/server";
import { type EmailOtpType } from "@supabase/supabase-js";

import { createServerSupabaseClient } from "@/lib/supabase/server";

export async function GET(request: NextRequest) {
  const { searchParams, origin } = new URL(request.url);

  const code = searchParams.get("code");
  const token_hash = searchParams.get("token_hash");
  const type = searchParams.get("type") as EmailOtpType | null;

  const next = searchParams.get("next")?.startsWith("/")
    ? searchParams.get("next")!
    : "/";

  const supabase = await createServerSupabaseClient();

  /**
   * STEP 1: Verify OTP (ONLY for magic link login)
   * Google OAuth does NOT need this
   */
  if (code) {
    const { error } = await supabase.auth.exchangeCodeForSession(code);

    if (error) {
      return NextResponse.redirect(`${origin}/auth-code-error`);
    }
  } else if (token_hash && type) {
    const { error } = await supabase.auth.verifyOtp({
      type,
      token_hash,
    });

    if (error) {
      return NextResponse.redirect(`${origin}/auth-code-error`);
    }
  } else {
    return NextResponse.redirect(`${origin}/auth-code-error`);
  }

  /**
   * STEP 2: Check name & redirect to profile if !exists
   */

  const {
    data: { user },
  } = await supabase.auth.getUser();

  const existingName =
    user?.user_metadata?.full_name || user?.user_metadata?.name;

  if (!existingName) {
    return NextResponse.redirect(`${origin}/onboarding/profile`);
  }

  /**
   * STEP 3: Decide onboarding vs app entry
   */
  const { data: prefs } = await supabase
    .from("user_preferences")
    .select("categories")
    .eq("user_id", user.id)
    .maybeSingle();

  const needsOnboarding =
    !prefs || !prefs.categories || prefs.categories.length === 0;

  // No preferences yet → onboarding
  if (needsOnboarding) {
    return NextResponse.redirect(`${origin}/onboarding/preferences`);
  }

  /**
   * STEP 4: User is fully set up
   */
  return NextResponse.redirect(`${origin}${next}`);
}
