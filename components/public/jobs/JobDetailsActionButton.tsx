import { JobDetailsProps } from "@/types/job";

import { AdvertisementButton } from "./AdvertisementButton";
import JobSaveButton from "./JobSaveButton";
import { ApplyButton } from "./ApplyButton";
import ShareJobButton from "./ShareJobButton";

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
      <div className={`grid grid-cols-3 gap-2 ${isLoggedIn ? "pb-18" : ""}`}>
        <JobSaveButton
          isLoggedIn={isLoggedIn}
          isMobile={isMobile}
          jobId={job.id}
          saved={job.isSaved}
        />
        <ApplyButton applyUrl={job.applyUrl} />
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
          <JobSaveButton
            isLoggedIn={isLoggedIn}
            jobId={job.id}
            saved={job.isSaved}
          />
        </div>
      </div>

      <ApplyButton applyUrl={job.applyUrl} />
      <ShareJobButton
        fullWidth
        className="justify-center overflow-hidden border  font-semibold border-slate-300 dark:border-white/20 rounded-xl"
        overview={job.overview}
        title={job.title}
        variant="desktop"
      />
    </div>
  );
};
