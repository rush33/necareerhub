import { Metadata } from "next";

export const metadata: Metadata = {
  title: "NE Career Hub Blog – Application Guides & Exam Tips",
  description:
    "Practical guides to help you apply for government jobs, understand eligibility criteria, prepare for exams, and avoid common mistakes before deadlines.",
  robots: {
    index: true,
    follow: true,
  },
  openGraph: {
    title: "Resources – NE Career Hub",
    description:
      "Guides, blog posts, and exam resources for government job seekers in Northeast India.",
    type: "website",
  },
};

export default function ResourcesLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <section className="mt-3">{children}</section>;
}
