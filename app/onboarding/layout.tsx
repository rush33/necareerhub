import { Metadata } from "next";
import { ReactNode } from "react";
import { redirect } from "next/navigation";
import { headers } from "next/headers";

import { createServerSupabaseClient } from "@/lib/supabase/server";
import AuthNavbar from "@/components/heroui/AuthNavbar";

export const metadata: Metadata = {
  title: {
    template: "%s | Setup Profile",
    default: "Onboarding | NE Career Hub",
  },
  robots: {
    index: false,
    follow: false,
  },
};

export default async function OnboardingLayout({
  children,
}: {
  children: ReactNode;
}) {
  const supabase = await createServerSupabaseClient();
  const headersList = await headers();
  const pathname = headersList.get("x-pathname") ?? "";

  const {
    data: { user },
  } = await supabase.auth.getUser();

  // 1️⃣ Not authenticated → login
  if (!user) {
    redirect("/login");
  }

  // Fetch profile + preferences
  const [{ data: profile }, { data: prefs }] = await Promise.all([
    supabase.from("profiles").select("name").eq("id", user.id).single(),

    supabase
      .from("user_preferences")
      .select("categories")
      .eq("user_id", user.id)
      .single(),
  ]);

  const hasName = Boolean(profile?.name);
  const hasPrefs = Boolean(prefs?.categories?.length);

  // 2️⃣ Fully onboarded → jobs
  if (hasName && hasPrefs) {
    redirect("/");
  }

  // Step enforcement
  if (pathname.includes("/preferences") && !hasName) {
    redirect("/onboarding/profile");
  }

  if (pathname.includes("/profile") && hasName) {
    redirect("/onboarding/preferences");
  }

  return (
    <div className="relative min-h-screen w-full">
      <AuthNavbar />
      {/* Background glow effects */}
      <div className="fixed inset-0 bg-[radial-gradient(circle_at_20%_80%,rgba(168,85,247,0.15),transparent_50%)] dark:bg-[radial-gradient(circle_at_20%_80%,rgba(168,85,247,0.15),transparent_50%)]" />
      <div className="fixed inset-0 bg-[radial-gradient(circle_at_80%_80%,rgba(59,130,246,0.1),transparent_50%)] dark:bg-[radial-gradient(circle_at_80%_80%,rgba(59,130,246,0.1),transparent_50%)]" />

      {/* Stronger glows for light mode */}
      <div className="fixed inset-0 bg-[radial-gradient(circle_at_20%_80%,rgba(168,85,247,0.20),transparent_30%)] dark:hidden" />
      <div className="fixed inset-0 bg-[radial-gradient(circle_at_80%_80%,rgba(59,130,246,0.15),transparent_30%)] dark:hidden" />

      <div className="relative z-10 mx-auto w-full max-w-7xl px-4 md:px-12">
        {children}
      </div>
    </div>
  );
}
