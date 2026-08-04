"use client";

import { Button } from "@heroui/button";

import { AnimatedBookmark, useJobSaveState } from "./saveJobUi";

interface JobCardReminderSaveActionProps {
  isLoggedIn: boolean;
  jobId: string;
  saved: boolean;
}

export default function JobCardReminderSaveAction({
  isLoggedIn,
  jobId,
  saved,
}: JobCardReminderSaveActionProps) {
  const { isSaved, loading, toggleSave } = useJobSaveState({
    isLoggedIn,
    jobId,
    saved,
  });

  if (!isLoggedIn) {
    return (
      <button
        className="relative text-[13px] md:text-sm dark:text-yellow-300 text-yellow-700 decoration-dotted underline underline-offset-4 whitespace-nowrap inline-flex items-center gap-1.5 disabled:opacity-50 cursor-pointer"
        disabled={loading}
        onClick={toggleSave}
      >
        Get Reminders 🔔
      </button>
    );
  }

  return (
    <Button
      className="relative z-20 h-8 px-3 text-xs md:text-sm border border-default-400/90 dark:border-default-500"
      endContent={<AnimatedBookmark saved={isSaved} />}
      isDisabled={loading}
      radius="sm"
      variant="bordered"
      onPress={toggleSave}
    >
      {isSaved ? "Saved" : "Save"}
    </Button>
  );
}
