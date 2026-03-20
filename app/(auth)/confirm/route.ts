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

    const next = searchParams.get("next")?.startsWith("/")
      ? searchParams.get("next")!
      : "/";

    const supabase = await createServerSupabaseClient();

    /**
     * STEP 1: Verify OTP (Magic link login)
     */
    Sentry.setTag("route", "auth_callback");
    if (code) {
      const { error } = await supabase.auth.exchangeCodeForSession(code);

      if (error) {
        Sentry.captureException(error, {
          tags: {
            service: "auth",
            operation: "exchangeCodeForSession",
          },
          extra: {
            code,
            origin,
          },
        });

        return NextResponse.redirect(`${origin}/auth-code-error`);
      }
    } else if (token_hash && type) {
      const { error } = await supabase.auth.verifyOtp({
        type,
        token_hash,
      });

      if (error) {
        Sentry.captureException(error, {
          tags: {
            service: "auth",
            operation: "verifyOtp",
          },
          extra: {
            type,
            token_hash,
          },
        });

        return NextResponse.redirect(`${origin}/auth-code-error`);
      }
    } else {
      Sentry.captureMessage("Auth callback missing required parameters", {
        level: "warning",
        tags: {
          service: "auth",
          operation: "callback",
        },
      });

      return NextResponse.redirect(`${origin}/auth-code-error`);
    }

    /**
     * STEP 2: Fetch user
     */
    const {
      data: { user },
    } = await supabase.auth.getUser();

    Sentry.setUser({
      id: user?.id,
      email: user?.email,
    });

    const existingName =
      user?.user_metadata?.full_name || user?.user_metadata?.name;

    if (!existingName) {
      Sentry.addBreadcrumb({
        category: "auth",
        message: "User missing profile name → onboarding",
        level: "info",
      });

      return NextResponse.redirect(`${origin}/onboarding/profile`);
    }

    /**
     * STEP 3: Check onboarding preferences
     */
    const { data: prefs, error: prefsError } = await supabase
      .from("user_preferences")
      .select("categories")
      .eq("user_id", user.id)
      .maybeSingle();

    if (prefsError) {
      Sentry.captureException(prefsError, {
        tags: {
          service: "database",
          operation: "fetch_user_preferences",
        },
        extra: {
          user_id: user.id,
        },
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
     * STEP 4: User ready
     */
    return NextResponse.redirect(`${origin}${next}`);
  } catch (err) {
    Sentry.captureException(err);

    return NextResponse.redirect(`/auth-code-error`);
  }
}
