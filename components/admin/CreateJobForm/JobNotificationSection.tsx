"use client";

import { useState, useEffect } from "react";
import { LuBell } from "react-icons/lu";

import TiptapEditor from "@/components/admin/TiptapEditor";
import { JobFormSectionProps } from "@/types/addjob";

export default function JobNotificationSection({
  values,
}: JobFormSectionProps) {
  const [content, setContent] = useState("");

  useEffect(() => {
    if (values?.description) {
      setContent(values.description);
    }
  }, [values?.description]);

  return (
    <div className="rounded-2xl border border-divider bg-background p-6 space-y-4">
      <div className="flex justify-between items-center">
        <h2 className="text-xl font-semibold flex items-center gap-2">
          <LuBell className="text-purple-500" size={24} />
          Job Notification Details
        </h2>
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
