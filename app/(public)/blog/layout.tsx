import { Metadata } from "next";

export const metadata: Metadata = {
  title: "NE Career Hub Blog – Application Guides & Exam Tips",
  description:
    "Practical guides to help you apply for government jobs, understand eligibility criteria, prepare for exams, and avoid common mistakes before deadlines.",
  alternates: {
    canonical: "/blog",
  },
};

export default function BlogLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <section className="mt-3">{children}</section>;
}
