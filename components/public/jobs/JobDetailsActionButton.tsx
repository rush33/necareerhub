import type { ReactNode } from "react";

import { JobDetailsProps } from "@/types/job";

import { AdvertisementButton } from "./AdvertisementButton";
import JobSaveButton from "./JobSaveButton";
import { ApplyButton } from "./ApplyButton";

export const JobDetailsActionButtons = ({
  job,
  isMobile = false,
  isLoggedIn,
  saveAction,
  mobileSaveAction,
}: {
  job: JobDetailsProps["job"];
  isMobile?: boolean;
  isLoggedIn: boolean;
  saveAction?: ReactNode;
  mobileSaveAction?: ReactNode;
}) => {
  // ---------------------------------------------------------
  // 1. MOBILE LAYOUT:
  // ---------------------------------------------------------
  if (isMobile) {
    return (
      <div className={`grid grid-cols-3 gap-2 ${isLoggedIn ? "pb-18" : ""}`}>
        {mobileSaveAction ?? (
          <JobSaveButton
            isLoggedIn={isLoggedIn}
            isMobile={isMobile}
            jobId={job.id}
            saved={job.isSaved}
          />
        )}
        <ApplyButton applyUrl={job.applyUrl} isLoggedIn={isLoggedIn} />
        <AdvertisementButton
          advertisementUrl={job.advertisementUrl}
          variant="bordered"
        />
      </div>
    );
  }

  // ---------------------------------------------------------
  // DESKTOP LAYOUT: Two Rows (Stacked)
  // ---------------------------------------------------------
  return (
    <div className="flex flex-col gap-3 w-full">
      <div className="flex items-center gap-3">
        <div className="flex-1">
          <AdvertisementButton
            advertisementUrl={job.advertisementUrl}
            variant="bordered"
          />
        </div>
        <div className="flex-1">
          {saveAction ?? (
            <JobSaveButton
              isLoggedIn={isLoggedIn}
              jobId={job.id}
              saved={job.isSaved}
            />
          )}
        </div>
      </div>

      <ApplyButton applyUrl={job.applyUrl} isLoggedIn={isLoggedIn} />
    </div>
  );
};
