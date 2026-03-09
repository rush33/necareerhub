import { JobDetailsProps } from "@/types/job";

import { AdvertisementButton } from "./AdvertisementButton";
import JobSaveButton from "./JobSaveButton";
import { ApplyButton } from "./ApplyButton";

export const JobDetailsActionButtons = ({
  job,
  isMobile = false,
  isLoggedIn,
}: {
  job: JobDetailsProps["job"];
  isMobile?: boolean;
  isLoggedIn: boolean;
}) => {
  // ---------------------------------------------------------
  // 1. MOBILE LAYOUT:
  // ---------------------------------------------------------
  if (isMobile) {
    return (
      <div className="flex w-full items-center gap-2">
        <JobSaveButton
          isLoggedIn={isLoggedIn}
          isMobile={isMobile}
          jobId={job.id}
          saved={job.isSaved}
        />

        <div className="flex-1">
          <AdvertisementButton
            advertisementUrl={job.advertisementUrl}
            variant="bordered"
          />
        </div>

        <ApplyButton applyUrl={job.applyUrl} />
      </div>
    );
  }

  // ---------------------------------------------------------
  // DESKTOP LAYOUT: Two Rows (Stacked)
  // ---------------------------------------------------------
  return (
    <div className="flex flex-col gap-3 w-full">
      <div className="flex items-center gap-3 justify-around">
        <AdvertisementButton
          advertisementUrl={job.advertisementUrl}
          variant="bordered"
        />
        <JobSaveButton
          isLoggedIn={isLoggedIn}
          jobId={job.id}
          saved={job.isSaved}
        />
      </div>

      <ApplyButton applyUrl={job.applyUrl} />
    </div>
  );
};
