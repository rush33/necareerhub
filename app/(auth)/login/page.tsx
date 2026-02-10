import { redirect } from "next/navigation";

import { createServerSupabaseClient } from "@/lib/supabase/server";

import LoginCard from "./LoginCard";
import MarketingSection from "./MarketingSection";

export default async function LoginPage() {
  const supabase = await createServerSupabaseClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (user) redirect("/");

  return (
    <div className="relative min-h-screen w-full bg-black text-white">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_20%_30%,rgba(168,85,247,0.25),transparent_40%)]" />
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_80%_70%,rgba(59,130,246,0.15),transparent_40%)]" />

      <div className="relative z-10 mx-auto flex min-h-screen w-full max-w-7xl flex-col pb-[480px] md:flex-row md:items-center md:justify-between md:gap-12 md:px-12 md:pb-0">
        <div className="w-full px-4 pt-8 pb-6 md:w-auto md:max-w-xl md:px-0 md:pt-0 md:pb-0">
          <MarketingSection />
        </div>

        <div className="fixed bottom-0 left-0 right-0 z-50 px-4 pb-4 md:static md:z-auto md:w-auto md:px-0 md:pb-0">
          <LoginCard />
        </div>
      </div>
    </div>
  );
}
