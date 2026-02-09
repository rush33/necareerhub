"use client";
import { useState } from "react";

import TiptapEditor from "@/components/admin/TiptapEditor";

export default function JobNotificationSection() {
  const [content, setContent] = useState("");

  return (
    <div className="rounded-2xl border border-divider bg-background p-6 space-y-4">
      <div className="flex justify-between items-center">
        <h2 className="text-xl font-semibold">Job Notification Details</h2>
        <button
          className="text-xs text-primary hover:underline"
          type="button"
          onClick={() => setContent("")}
        >
          Reset
        </button>
      </div>

      <TiptapEditor
        content={content}
        placeholder="Start typing the job details..."
        onChange={setContent}
      />
      <input name="description" type="hidden" value={content} />
    </div>
  );
}
