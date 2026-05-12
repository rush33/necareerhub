import { NextRequest, NextResponse } from "next/server";
import { type EmailOtpType } from "@supabase/supabase-js";
import * as Sentry from "@sentry/nextjs";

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

    Sentry.setTag("route", "auth_callback");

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

        Sentry.captureException(error, {
          tags: { service: "auth", operation: "exchangeCodeForSession" },
          extra: { code, origin },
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
      Sentry.captureMessage(
        hasAuthParams
          ? "Auth params present but session not established"
          : "No auth params and no active session",
        {
          level: "warning",
          tags: { service: "auth", operation: "callback" },
        },
      );

      return NextResponse.redirect(`${origin}/auth-code-error`);
    }

    Sentry.setUser({
      id: user.id,
      email: user.email,
    });

    /**
     * STEP 3: Check onboarding (Profile Name)
     */
    const existingName =
      user.user_metadata?.full_name || user.user_metadata?.name;

    if (!existingName) {
      Sentry.addBreadcrumb({
        category: "auth",
        message: "User missing profile name → onboarding",
        level: "info",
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
      Sentry.captureException(prefsError, {
        tags: { service: "database", operation: "fetch_user_preferences" },
        extra: { user_id: user.id },
      });
    }

    const needsOnboarding =
      !prefs || !prefs.categories || prefs.categories.length === 0;

    if (needsOnboarding) {
      Sentry.addBreadcrumb({
        category: "auth",
        message: "User missing preferences → onboarding",
        level: "info",
      });

      return NextResponse.redirect(`${origin}/onboarding/preferences`);
    }

    /**
     * STEP 5: User ready
     */
    const response = NextResponse.redirect(`${origin}${next}`);

    response.cookies.set("nech-auth", "1", {
      path: "/",
      maxAge: 60 * 60 * 24 * 365,
      httpOnly: false,
      sameSite: "lax",
    });

    return response;
  } catch (err) {
    Sentry.captureException(err);

    return NextResponse.redirect(`/auth-code-error`);
  }
}
