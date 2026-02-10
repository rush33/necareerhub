import { Link } from "@heroui/link";

import { Navbar } from "@/components/heroui/navbar";

export default function PublicLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="relative flex min-h-screen flex-col">
      {/* Background glow effects - subtle for homepage */}
      <div className="fixed inset-0 bg-[radial-gradient(circle_at_20%_30%,rgba(168,85,247,0.15),transparent_50%)]" />
      <div className="fixed inset-0 bg-[radial-gradient(circle_at_80%_70%,rgba(59,130,246,0.1),transparent_50%)]" />

      {/* Content */}
      <div className="relative z-10 flex min-h-screen flex-col">
        <Navbar />

        <main className="container mx-auto max-w-7xl px-6 pt-6 flex-grow">
          {children}
        </main>

        <footer className="flex items-center justify-center py-3">
          <Link isExternal className="flex items-center gap-1" href="#">
            <span className="text-default-600">
              Developed and maintained by
            </span>
            <span className="text-primary">Rushad Ahmed</span>
          </Link>
        </footer>
      </div>
    </div>
  );
}
