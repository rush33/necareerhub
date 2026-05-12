import type { ReactNode } from "react";

import Header from "@/components/heroui/Header";

export default function JobsFromReelsLayout({
  children,
}: {
  children: ReactNode;
}) {
  return (
    <div className="relative flex min-h-screen flex-col">
      <div className="fixed inset-0 bg-[radial-gradient(circle_at_20%_80%,rgba(168,85,247,0.15),transparent_50%)] dark:bg-[radial-gradient(circle_at_20%_80%,rgba(168,85,247,0.15),transparent_50%)]" />
      <div className="fixed inset-0 bg-[radial-gradient(circle_at_80%_80%,rgba(59,130,246,0.1),transparent_50%)] dark:bg-[radial-gradient(circle_at_80%_80%,rgba(59,130,246,0.1),transparent_50%)]" />

      <div className="relative z-10 flex min-h-screen flex-col">
        <Header isAuthenticated={false} />
        <main className="container mx-auto w-full max-w-7xl flex-grow px-6 pt-4">
          {children}
        </main>
      </div>
    </div>
  );
}
