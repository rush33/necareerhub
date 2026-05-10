"use client";

import JobSaveButton from "./JobSaveButton";

type SaveJobButtonProps = {
  isLoggedIn: boolean;
  jobId: string;
  initialSaved: boolean;
  isMobile?: boolean;
};

export default function SaveJobButton({
  isLoggedIn,
  jobId,
  initialSaved,
  isMobile = false,
}: SaveJobButtonProps) {
  return (
    <JobSaveButton
      isLoggedIn={isLoggedIn}
      isMobile={isMobile}
      jobId={jobId}
      saved={initialSaved}
    />
  );
}
