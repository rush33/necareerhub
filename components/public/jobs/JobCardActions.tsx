"use client";

import { JobCardActionsProps } from "@/types/job";

import JobCardReminderSaveAction from "./JobCardReminderSaveAction";

export default function JobCardActions({
  isLoggedIn,
  jobId,
  saved,
}: JobCardActionsProps) {
  return (
    <JobCardReminderSaveAction
      isLoggedIn={isLoggedIn}
      jobId={jobId}
      saved={saved}
    />
  );
}
