import { NextRequest, NextResponse } from "next/server";
import { type EmailOtpType } from "@supabase/supabase-js";

import { logError, logInfo, logWarn } from "@/lib/logger";
import { createServerSupabaseClient } from "@/lib/supabase/server";

export async function GET(request: NextRequest) {
  try {
    const { searchParams, origin } = new URL(request.url);

    const code = searchParams.get("code");
    const token_hash = searchParams.get("token_hash");
    const type = searchParams.get("type") as EmailOtpType | null;
    const hasAuthParams = !!(code || (token_hash && type));

    const next = searchParams.get("next")?.startsWith("/")
      ? searchParams.get("next")!
      : "/";

    const supabase = await createServerSupabaseClient();

    /**
     * STEP 1: Establish Session (if not already established client-side)
     */
    if (code) {
      // Handles Google OAuth redirects
      const { error } = await supabase.auth.exchangeCodeForSession(code);

      if (error) {
        if (error.name === "AuthPKCECodeVerifierMissingError") {
          return NextResponse.redirect(`${origin}/login?error=expired`);
        }

        await logError(error, {
          route: "/confirm",
          context: "auth_callback",
          service: "auth",
          operation: "exchangeCodeForSession",
          code,
          origin,
        });

        return NextResponse.redirect(`${origin}/auth-code-error`);
      }
    }

    /**
     * STEP 2: Fetch user to verify session exists
     */
    const {
      data: { user },
      error: userError,
    } = await supabase.auth.getUser();

    if (userError || !user) {
      // If there's no code, no token, AND no active session, reject the request.
      await logWarn(
        hasAuthParams
          ? "Auth params present but session not established"
          : "No auth params and no active session",
        {
          route: "/confirm",
          context: "auth_callback",
          service: "auth",
          operation: "callback",
        },
      );

      return NextResponse.redirect(`${origin}/auth-code-error`);
    }

    await logInfo("Authenticated user in callback", {
      route: "/confirm",
      context: "auth_callback",
      user_id: user.id,
      user_email: user.email,
    });

    /**
     * STEP 3: Check onboarding (Profile Name)
     */
    const existingName =
      user.user_metadata?.full_name || user.user_metadata?.name;

    if (!existingName) {
      await logInfo("User missing profile name, redirecting to onboarding", {
        route: "/confirm",
        context: "auth_callback",
        category: "auth",
        user_id: user.id,
      });

      return NextResponse.redirect(`${origin}/onboarding/profile`);
    }

    /**
     * STEP 4: Check onboarding (Preferences)
     */
    const { data: prefs, error: prefsError } = await supabase
      .from("user_preferences")
      .select("categories")
      .eq("user_id", user.id)
      .maybeSingle();

    if (prefsError) {
      await logError(prefsError, {
        route: "/confirm",
        context: "auth_callback",
        service: "database",
        operation: "fetch_user_preferences",
        user_id: user.id,
      });
    }

    const needsOnboarding =
      !prefs || !prefs.categories || prefs.categories.length === 0;

    if (needsOnboarding) {
      await logInfo("User missing preferences, redirecting to onboarding", {
        route: "/confirm",
        context: "auth_callback",
        category: "auth",
        user_id: user.id,
      });

      const onboardingResponse = NextResponse.redirect(
        `${origin}/onboarding/preferences`,
      );

      // Pre-set so the cookie exists from the moment auth is confirmed.
      // savePreferences action will also write it as the authoritative final write.
      onboardingResponse.cookies.set("nech-auth", "1", {
        path: "/",
        maxAge: 60 * 60 * 24 * 365,
        httpOnly: false,
        secure: process.env.NODE_ENV === "production",
        sameSite: "lax",
      });

      return onboardingResponse;
    }

    /**
     * STEP 5: User ready
     */
    const response = NextResponse.redirect(`${origin}${next}`);

    response.cookies.set("nech-auth", "1", {
      path: "/",
      maxAge: 60 * 60 * 24 * 365,
      httpOnly: false,
      secure: process.env.NODE_ENV === "production",
      sameSite: "lax",
    });

    return response;
  } catch (err) {
    await logError(err, {
      route: "/confirm",
      context: "auth_callback",
    });

    return NextResponse.redirect(`/auth-code-error`);
  }
}
