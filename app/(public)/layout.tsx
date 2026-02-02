import { Link } from "@heroui/link";

import { Navbar } from "@/components/heroui/navbar";

export default function PublicLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="relative flex min-h-screen flex-col">
      <Navbar />

      <main className="container mx-auto max-w-7xl px-6 pt-6 flex-grow">
        {children}
      </main>

      <footer className="flex items-center justify-center py-3">
        <Link
          isExternal
          href="https://heroui.com"
          className="flex items-center gap-1"
        >
          <span className="text-default-600">Developed and maintained by</span>
          <span className="text-primary">Rushad Ahmed</span>
        </Link>
      </footer>
    </div>
  );
}
