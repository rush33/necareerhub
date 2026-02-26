import fs from "fs";
import path from "path";

import ReactMarkdown from "react-markdown";
import { Metadata } from "next";

import { title } from "@/components/heroui/primitives";

export const metadata: Metadata = {
  title: "Privacy Policy – Data & Email Alert Information | NE Career Hub",
  description:
    "Read our privacy policy to understand how we handle user data, email notifications, saved job preferences, and security practices.",
  alternates: {
    canonical: "/privacy",
  },
};

export default function PrivacyPage() {
  const filePath = path.join(process.cwd(), "content/privacy.md");
  const content = fs.readFileSync(filePath, "utf8");

  return (
    <div className="max-w-3xl mx-auto py-10">
      <h1 className={title({ size: "sm" })}>Privacy Policy</h1>

      <div className="prose dark:prose-invert mt-6">
        <ReactMarkdown>{content}</ReactMarkdown>
      </div>
    </div>
  );
}
