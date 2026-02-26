import { Metadata } from "next";

export const metadata: Metadata = {
  title: "About Us",
  description:
    "Discover how NE Career Hub helps North East aspirants track verified government job notifications, organize applications, and get alerts before deadlines close.",
  alternates: {
    canonical: "/about",
  },
};
export default function AboutLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    // <section className="flex flex-col items-center justify-center gap-4 py-8 md:py-10">
    <section className="mt-6">
      {/* <div className="inline-block max-w-lg text-center justify-center"> */}
      <div className="text-center">{children}</div>
    </section>
  );
}
