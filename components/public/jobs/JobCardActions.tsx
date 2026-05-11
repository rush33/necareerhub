"use client";

import { Skeleton } from "@heroui/skeleton";

import { JobCardActionsProps } from "@/types/job";

import JobCardReminderSaveAction from "./JobCardReminderSaveAction";

export default function JobCardActions({
  isAuthLoading = false,
  isLoggedIn,
  jobId,
  saved,
}: JobCardActionsProps & { isAuthLoading?: boolean }) {
  if (isAuthLoading) return <Skeleton className="h-9 w-24 rounded-lg" />;

  return (
    <JobCardReminderSaveAction
      isLoggedIn={isLoggedIn}
      jobId={jobId}
      saved={saved}
    />
  );
}
