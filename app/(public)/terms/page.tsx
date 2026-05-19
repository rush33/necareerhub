import ReactMarkdown from "react-markdown";
import { Metadata } from "next";

import { termsContent } from "@/content/terms";
import { title } from "@/components/heroui/primitives";

export const metadata: Metadata = {
  title: "Terms of Service – NE Career Hub",
  description:
    "Understand the rules and responsibilities for using NE Career Hub, including account usage, job information accuracy, and notification services.",
  alternates: {
    canonical: "/terms",
  },
};

export default function TermsPage() {
  return (
    <div className="max-w-3xl mx-auto py-10">
      <h1 className={title({ size: "sm" })}>Terms of Service</h1>
      <div className="prose dark:prose-invert mt-6">
        <ReactMarkdown>{termsContent}</ReactMarkdown>
      </div>
    </div>
  );
}
