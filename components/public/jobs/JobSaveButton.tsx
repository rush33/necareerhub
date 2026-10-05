"use client";

import { Button } from "@heroui/button";

import { SaveJobBtnProps } from "@/types/job";

import { AnimatedBookmark, useJobSaveState } from "./saveJobUi";

const JobSaveButton = ({
  isMobile = false,
  jobId,
  saved,
  isLoggedIn,
}: SaveJobBtnProps) => {
  const savedStyles =
    "border-yellow-400 text-yellow-600 bg-yellow-50 hover:bg-yellow-100 dark:bg-yellow-400/10 dark:text-yellow-300 dark:border-yellow-400 dark:hover:bg-yellow-400/20";

  const { isSaved, loading, toggleSave } = useJobSaveState({
    isLoggedIn,
    jobId,
    saved,
  });

  if (isMobile) {
    return (
      <Button
        aria-label="Save"
        className={`w-full font-semibold relative overflow-hidden border border-slate-300 dark:border-white/20 rounded-2xl ${isSaved ? savedStyles : ""}`}
        isDisabled={loading}
        variant="bordered"
        onPress={toggleSave}
      >
        {isSaved ? "" : "Remind Me"}
        <AnimatedBookmark saved={isSaved} />
      </Button>
    );
  }

  return (
    <Button
      aria-label="Get Reminder"
      className={`text-sm relative overflow-hidden border  font-semibold border-slate-300 dark:border-white/20 rounded-2xl w-full ${isSaved ? savedStyles : ""}`}
      endContent={<AnimatedBookmark saved={isSaved} />}
      isDisabled={loading}
      variant="bordered"
      onPress={toggleSave}
    >
      {isSaved ? "Reminder Set" : "Get Reminder"}
    </Button>
  );
};

export default JobSaveButton;
