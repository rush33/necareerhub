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
        className={`w-fullrelative overflow-hidden border-2 border-default-400 ${isSaved ? savedStyles : ""}`}
        isDisabled={loading}
        variant="bordered"
        onPress={toggleSave}
      >
        Save
        <AnimatedBookmark saved={isSaved} />
      </Button>
    );
  }

  return (
    <Button
      aria-label="Save Job"
      className={`text-sm relative overflow-hidden border-2 border-default-400   w-full ${isSaved ? savedStyles : ""}`}
      endContent={<AnimatedBookmark saved={isSaved} />}
      isDisabled={loading}
      variant="bordered"
      onPress={toggleSave}
    >
      {isSaved ? "Saved" : "Save Job"}
    </Button>
  );
};

export default JobSaveButton;
