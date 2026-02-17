import { ArrowTopRightOnSquareIcon } from "@heroicons/react/24/outline";
import { Button } from "@heroui/button";
import Link from "next/link";

import { JobDetailsProps } from "@/types/job";

import { AdvertisementButton } from "./AdvertiesmentButton";
import JobSaveButton from "./JobSaveButton";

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

        <Button
          as={Link}
          className="flex-1"
          color="primary"
          endContent={<ArrowTopRightOnSquareIcon className="h-4 w-4" />}
          href={job.applyUrl}
          target="_blank"
        >
          Apply
        </Button>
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

      <Button
        as={Link}
        className="w-full"
        color="primary"
        endContent={<ArrowTopRightOnSquareIcon className="h-4 w-4" />}
        href={job.applyUrl}
        target="_blank"
      >
        Apply Online
      </Button>
    </div>
  );
};
