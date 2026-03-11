import { createServerSupabaseClient } from "@/lib/supabase/server";

import ProfilePage from "./ProfilePage";

export const metadata = { title: "Profile" };

export default async function Page() {
  const supabase = await createServerSupabaseClient();

  const {
    data: { user },
  } = await supabase.auth.getUser();

  const username = user?.user_metadata?.name ?? "";

  return <ProfilePage userName={username} />;
}
