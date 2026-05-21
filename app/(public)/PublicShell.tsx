"use client";

import { ReactNode, useEffect, useState } from "react";

import Footer from "@/components/heroui/Footer";
import Header from "@/components/heroui/Header";
import BottomNavbar from "@/components/heroui/BottomNavbar";
import { createClient } from "@/lib/supabase/client";

function hasNechAuthCookie() {
  return document.cookie.split(";").some((cookiePart) => {
    const [name, ...rest] = cookiePart.trim().split("=");

    if (name !== "nech-auth") return false;

    return rest.join("=").trim() !== "";
  });
}

function hasSupabaseAuthCookie() {
  return document.cookie.split(";").some((cookiePart) => {
    const [name] = cookiePart.trim().split("=");

    return name.startsWith("sb-") && name.includes("-auth-token");
  });
}

function writeNechAuthCookie() {
  const secure =
    typeof window !== "undefined" && window.location.protocol === "https:"
      ? "; Secure"
      : "";

  document.cookie = `nech-auth=1; path=/; max-age=${60 * 60 * 24 * 365}; SameSite=Lax${secure}`;
}

function clearNechAuthCookie() {
  document.cookie = "nech-auth=; path=/; max-age=0; SameSite=Lax";
}

export default function PublicShell({ children }: { children: ReactNode }) {
  const [isAuthenticated, setIsAuthenticated] = useState<boolean | null>(null);

  useEffect(() => {
    // Fast path only when both auth markers exist.
    // This avoids stale UI when nech-auth outlives Supabase auth cookies.
    if (hasNechAuthCookie() && hasSupabaseAuthCookie()) {
      setIsAuthenticated(true);

      return;
    }

    // Fallback: cookie is missing (new device, cleared cookies, pre-existing user,
    // or the onboarding path never wrote it). Check the actual Supabase session.
    // getSession() reads from localStorage — no network call on the browser client.
    const supabase = createClient();

    supabase.auth.getSession().then(({ data }) => {
      const hasSession = !!data.session;

      setIsAuthenticated(hasSession);

      // Self-heal: keep nech-auth aligned with real session state.
      if (hasSession) {
        writeNechAuthCookie();
      } else {
        clearNechAuthCookie();
      }
    });
  }, []);

  return (
    <div className="relative flex min-h-screen flex-col">
      {/* Background glow effects */}
      <div className="fixed inset-0 bg-[radial-gradient(circle_at_20%_80%,rgba(168,85,247,0.15),transparent_50%)] dark:bg-[radial-gradient(circle_at_20%_80%,rgba(168,85,247,0.15),transparent_50%)]" />
      <div className="fixed inset-0 bg-[radial-gradient(circle_at_80%_80%,rgba(59,130,246,0.1),transparent_50%)] dark:bg-[radial-gradient(circle_at_80%_80%,rgba(59,130,246,0.1),transparent_50%)]" />

      {/* Content */}
      <div className="relative z-10 flex min-h-screen flex-col">
        <Header isAuthenticated={isAuthenticated} />

        <main
          className={`container mx-auto max-w-7xl px-6 pt-4 flex-grow ${
            isAuthenticated === true ? "pb-16 md:pb-0" : ""
          }`}
        >
          {children}
        </main>
      </div>
      <BottomNavbar isAuthenticated={isAuthenticated} />
      <Footer />
    </div>
  );
}
