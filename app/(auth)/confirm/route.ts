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
     * STEP 3: Check onboarding completion — single source of truth,
     * no extra DB query, read straight off the JWT claim.
     */
    const onboardingComplete = user.app_metadata?.onboarding_complete === true;

    if (!onboardingComplete) {
      await logInfo("User has not completed onboarding, redirecting", {
        route: "/confirm",
        context: "auth_callback",
        category: "auth",
        user_id: user.id,
      });

      const onboardingResponse = NextResponse.redirect(
        `${origin}/onboarding/profile`,
      );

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
     * STEP 4: User ready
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
