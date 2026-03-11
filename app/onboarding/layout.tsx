import { Metadata } from "next";
import { ReactNode } from "react";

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
