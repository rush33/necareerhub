import type { ReactNode } from "react";
import type { SessionUser } from "@/types/job";

import { redirect } from "next/navigation";

import { createServerSupabaseClient } from "@/lib/supabase/server";
import Footer from "@/components/heroui/Footer";
import Header from "@/components/heroui/Header";
import BottomNavbar from "@/components/heroui/BottomNavbar";

export default async function ProtectedLayout({
  children,
}: {
  children: ReactNode;
}) {
  const supabase = await createServerSupabaseClient();
  const {
    data: { session },
  } = await supabase.auth.getSession();

  if (!session?.user) {
    redirect("/login");
  }

  const user: SessionUser = {
    id: session.user.id,
    name: session.user.user_metadata?.name?.split(" ")[0] || "Profile",
    avatar: session.user.user_metadata?.avatar_url || "",
  };

  return (
    <div className="relative flex min-h-screen flex-col">
      {/* Background glow effects */}
      <div className="fixed inset-0 bg-[radial-gradient(circle_at_20%_80%,rgba(168,85,247,0.15),transparent_50%)] dark:bg-[radial-gradient(circle_at_20%_80%,rgba(168,85,247,0.15),transparent_50%)]" />
      <div className="fixed inset-0 bg-[radial-gradient(circle_at_80%_80%,rgba(59,130,246,0.1),transparent_50%)] dark:bg-[radial-gradient(circle_at_80%_80%,rgba(59,130,246,0.1),transparent_50%)]" />

      {/* Content */}
      <div className="relative z-10 flex min-h-screen flex-col">
        <Header user={user} />

        <main className="container mx-auto max-w-7xl px-6 pt-8 pb-16 md:pb-0 flex-grow">
          {children}
        </main>
      </div>
      <BottomNavbar />
      <Footer />
    </div>
  );
}
