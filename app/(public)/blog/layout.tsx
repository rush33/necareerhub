import { Metadata } from "next";
import Script from "next/script";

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
  return (
    <>
      <Script
        async
        crossOrigin="anonymous"
        src="https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=ca-pub-5443883642969751"
        strategy="beforeInteractive"
      />
      {/* <script>(adsbygoogle = window.adsbygoogle || []).push({});</cript> */}
      <section className="mt-3">{children}</section>
    </>
  );
}
