import { createServerClient } from "@supabase/ssr";
import { NextResponse, type NextRequest } from "next/server";

const ONBOARDING_STEPS = [
  "profile",
  "identity",
  "qualification",
  "preferences",
  "contact",
  "functional-area",
  "certifications",
] as const;

type OnboardingStep = (typeof ONBOARDING_STEPS)[number];

function resolveTargetStep(nextStep: string | undefined): OnboardingStep {
  return (ONBOARDING_STEPS as readonly string[]).includes(nextStep ?? "")
    ? (nextStep as OnboardingStep)
    : "profile";
}

export default async function middleware(req: NextRequest) {
  const res = NextResponse.next();
  const pathname = req.nextUrl.pathname;

  // ─────────────────────────────────────────────
  // 🚀 FAST PATH: Unauthenticated Early Exit
  // ─────────────────────────────────────────────
  const hasAuthCookie = req.cookies
    .getAll()
    .some((c) => c.name.startsWith("sb-") && c.name.includes("-auth-token"));

  if (!hasAuthCookie) {
    if (pathname.startsWith("/admin") || pathname.startsWith("/onboarding")) {
      return NextResponse.redirect(new URL("/login", req.url));
    }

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
  // 3️⃣ Onboarding state — read from app_metadata (JWT), no DB query
  // ─────────────────────────────────────────────
  const onboardingComplete = user.app_metadata?.onboarding_complete === true;
  const nextStep = user.app_metadata?.next_step as string | undefined;

  // ─────────────────────────────────────────────
  // 4️⃣ Prevent logged-in users visiting login
  // ─────────────────────────────────────────────
  if (pathname.startsWith("/login")) {
    if (!onboardingComplete) {
      return NextResponse.redirect(
        new URL(`/onboarding/${resolveTargetStep(nextStep)}`, req.url),
      );
    }

    return NextResponse.redirect(new URL("/", req.url));
  }

  // ─────────────────────────────────────────────
  // 5️⃣ Step enforcement — resume from last saved step
  // ─────────────────────────────────────────────
  if (!onboardingComplete && !pathname.startsWith("/onboarding")) {
    const targetPath = `/onboarding/${resolveTargetStep(nextStep)}`;

    return NextResponse.redirect(new URL(targetPath, req.url));
  }

  // ─────────────────────────────────────────────
  // 6️⃣ Fully onboarded → block onboarding pages
  // ─────────────────────────────────────────────
  if (
    onboardingComplete &&
    pathname.startsWith("/onboarding") &&
    pathname !== "/onboarding/finish"
  ) {
    return NextResponse.redirect(new URL("/", req.url));
  }

  return res;
}

export const config = {
  matcher: ["/", "/login", "/admin/:path*", "/onboarding/:path*"],
};
