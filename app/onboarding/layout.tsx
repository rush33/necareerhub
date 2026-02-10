import { Metadata } from "next";
import { ReactNode } from "react";
import { redirect } from "next/navigation";
import { headers } from "next/headers";

import { createServerSupabaseClient } from "@/lib/supabase/server";
export const metadata: Metadata = {
  title: "Onboarding",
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
    <div className="relative min-h-screen w-full bg-black text-white">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_20%_30%,rgba(168,85,247,0.25),transparent_40%)]" />
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_80%_70%,rgba(59,130,246,0.15),transparent_40%)]" />

      <div className="relative z-10 mx-auto w-full max-w-7xl px-4 py-8 md:px-12 md:py-12">
        {children}
      </div>
    </div>
  );
}
