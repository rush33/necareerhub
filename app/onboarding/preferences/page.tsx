import { redirect } from "next/navigation";

import { createServerSupabaseClient } from "@/lib/supabase/server";

import PreferencesPage from "./PreferencesPage";

export const metadata = { title: "Preferences" };

export default async function Page() {
  const supabase = await createServerSupabaseClient();

  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) {
    redirect("/login");
  }

  const { data: profile } = await supabase
    .from("profiles")
    .select("name")
    .eq("id", user.id)
    .single();

  return <PreferencesPage userName={profile?.name ?? ""} />;
}
