import { Navbar } from "@/components/heroui/navbar";
import Footer from "@/components/heroui/Footer";
import FloatingCTA from "@/components/public/cta/floatingCTA";

export default function PublicLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="relative flex min-h-screen flex-col">
      {/* Background glow effects */}
      <div className="fixed inset-0 bg-[radial-gradient(circle_at_20%_80%,rgba(168,85,247,0.15),transparent_50%)] dark:bg-[radial-gradient(circle_at_20%_80%,rgba(168,85,247,0.15),transparent_50%)]" />
      <div className="fixed inset-0 bg-[radial-gradient(circle_at_80%_80%,rgba(59,130,246,0.1),transparent_50%)] dark:bg-[radial-gradient(circle_at_80%_80%,rgba(59,130,246,0.1),transparent_50%)]" />

      {/* Stronger glows for light mode */}
      <div className="fixed inset-0 bg-[radial-gradient(circle_at_20%_80%,rgba(168,85,247,0.20),transparent_30%)] dark:hidden" />
      <div className="fixed inset-0 bg-[radial-gradient(circle_at_80%_80%,rgba(59,130,246,0.15),transparent_30%)] dark:hidden" />

      {/* Content */}
      <div className="relative z-10 flex min-h-screen flex-col">
        <Navbar />

        <main className="container mx-auto max-w-7xl px-6 pt-6 flex-grow">
          {children}
          <FloatingCTA />
        </main>
      </div>
      <Footer />
    </div>
  );
}
