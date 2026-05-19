import { createServerClient } from "@supabase/ssr";
import { NextResponse, type NextRequest } from "next/server";

export const runtime = "experimental-edge";

export default async function middleware(req: NextRequest) {
  const res = NextResponse.next();
  const pathname = req.nextUrl.pathname;

  // ─────────────────────────────────────────────
  // 🚀 FAST PATH: Unauthenticated Early Exit
  // ─────────────────────────────────────────────
  // Check if any Supabase auth cookie exists (handles chunked cookies too)
  const hasAuthCookie = req.cookies
    .getAll()
    .some((c) => c.name.startsWith("sb-") && c.name.includes("-auth-token"));

  if (!hasAuthCookie) {
    // If no cookie, protect admin and onboarding routes
    if (pathname.startsWith("/admin") || pathname.startsWith("/onboarding")) {
      return NextResponse.redirect(new URL("/login", req.url));
    }

    // Let them view /login or anything else
    return res;
  }

  // ─────────────────────────────────────────────
  // 🔐 AUTHENTICATED PATH: Hit Supabase
  // ─────────────────────────────────────────────
  const supabase = createServerClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY!,
    {
      cookies: {
        getAll() {
          return req.cookies.getAll().map((c) => ({
            name: c.name,
            value: c.value,
          }));
        },
        setAll(cookiesToSet) {
          cookiesToSet.forEach(({ name, value, options }) => {
            res.cookies.set(name, value, options);
          });
        },
      },
    },
  );

  const {
    data: { user },
  } = await supabase.auth.getUser();

  // ─────────────────────────────────────────────
  // 1️⃣ Admin guard
  // ─────────────────────────────────────────────
  if (!user && pathname.startsWith("/admin")) {
    return NextResponse.redirect(new URL("/login", req.url));
  }

  // Skip onboarding checks for admin routes
  if (pathname.startsWith("/admin")) {
    return res;
  }

  // ─────────────────────────────────────────────
  // 2️⃣ Public users accessing onboarding
  // ─────────────────────────────────────────────
  if (!user && pathname.startsWith("/onboarding")) {
    return NextResponse.redirect(new URL("/login", req.url));
  }

  if (!user) {
    return res;
  }

  // ─────────────────────────────────────────────
  // 3️⃣ Fetch onboarding state
  // ─────────────────────────────────────────────
  const [{ data: profile }, { data: prefs }] = await Promise.all([
    supabase
      .from("profiles")
      .select("name,state_id")
      .eq("id", user.id)
      .single(),
    supabase
      .from("user_preferences")
      .select("categories")
      .eq("user_id", user.id)
      .single(),
  ]);

  const profileComplete = Boolean(profile?.name && profile?.state_id);
  const hasPrefs = Boolean(prefs?.categories?.length);

  // ─────────────────────────────────────────────
  // 4️⃣ Prevent logged-in users visiting login
  // ─────────────────────────────────────────────
  if (pathname.startsWith("/login")) {
    if (!profileComplete) {
      return NextResponse.redirect(new URL("/onboarding/profile", req.url));
    }

    if (!hasPrefs) {
      return NextResponse.redirect(new URL("/onboarding/preferences", req.url));
    }

    return NextResponse.redirect(new URL("/", req.url));
  }

  // ─────────────────────────────────────────────
  // 5️⃣ Handle /onboarding root
  // ─────────────────────────────────────────────
  if (pathname === "/onboarding") {
    if (!profileComplete) {
      return NextResponse.redirect(new URL("/onboarding/profile", req.url));
    }

    if (!hasPrefs) {
      return NextResponse.redirect(new URL("/onboarding/preferences", req.url));
    }

    return NextResponse.redirect(new URL("/", req.url));
  }

  // ─────────────────────────────────────────────
  // 6️⃣ Step enforcement
  // ─────────────────────────────────────────────

  // Step 1: Profile
  if (!profileComplete) {
    if (!pathname.startsWith("/onboarding/profile")) {
      return NextResponse.redirect(new URL("/onboarding/profile", req.url));
    }
  }

  // Step 2: Preferences
  if (profileComplete && !hasPrefs) {
    if (!pathname.startsWith("/onboarding/preferences")) {
      return NextResponse.redirect(new URL("/onboarding/preferences", req.url));
    }
  }

  // ─────────────────────────────────────────────
  // 7️⃣ Fully onboarded → block onboarding pages
  // ─────────────────────────────────────────────
  if (profileComplete && hasPrefs && pathname.startsWith("/onboarding")) {
    return NextResponse.redirect(new URL("/", req.url));
  }

  return res;
}

export const config = {
  matcher: ["/login", "/onboarding/:path*", "/admin/:path*"],
};
