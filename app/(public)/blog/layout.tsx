import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Blogs",
};

export default function BlogLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <section className="py-8 md:py-10">{children}</section>;
}
