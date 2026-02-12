import fs from "fs";
import path from "path";

import ReactMarkdown from "react-markdown";

import { title } from "@/components/heroui/primitives";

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
