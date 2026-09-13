"use client";

import { ReactNode } from "react";

import Footer from "@/components/heroui/Footer";
import Header from "@/components/heroui/Header";
import BottomNavbar from "@/components/heroui/BottomNavbar";
import { useAuth } from "@/components/auth/AuthProvider";

export default function PublicShell({ children }: { children: ReactNode }) {
  const { isAuthenticated } = useAuth();

  return (
    <div className="relative flex min-h-screen flex-col">
      {/* Background glow effects */}
      <div className="fixed inset-0 bg-[radial-gradient(circle_at_20%_80%,rgba(168,85,247,0.15),transparent_50%)] dark:bg-[radial-gradient(circle_at_20%_80%,rgba(168,85,247,0.15),transparent_50%)]" />
      <div className="fixed inset-0 bg-[radial-gradient(circle_at_80%_80%,rgba(59,130,246,0.1),transparent_50%)] dark:bg-[radial-gradient(circle_at_80%_80%,rgba(59,130,246,0.1),transparent_50%)]" />

      {/* Content */}
      <div className="relative z-10 flex min-h-screen flex-col">
        <Header />

        <main
          className={`container mx-auto max-w-7xl px-6 pt-4 flex-grow ${
            isAuthenticated === true ? "pb-16 lg:pb-0" : ""
          }`}
        >
          {children}
        </main>
      </div>
      <BottomNavbar />
      <Footer />
    </div>
  );
}
