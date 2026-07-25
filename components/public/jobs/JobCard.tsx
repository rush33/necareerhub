import Link from "next/link";
import { ArrowRightIcon } from "@heroicons/react/24/outline";
import { Card } from "@heroui/card";

import { JobCardProps } from "@/types/job";
import {
  formatDate,
  getDaysLeftLabel,
  getLabelFromValue,
} from "@/utils/helpers";
import { POST_TYPE } from "@/lib/constants/postType";
import { LogoAvatar } from "@/components/heroui/LogoAvatar";
import { JobChip } from "@/components/heroui/JobChip";
import { jobCard } from "@/components/heroui/primitives";

import JobCardActions from "./JobCardActions";

const JobCard = ({
  id,
  slug,
  title,
  category,
  lastDate,
  departmentLogo,
  departmentName,
  isActive,
  isSaved,
  isLoggedIn,
  isAuthLoading = false,
}: JobCardProps & { isAuthLoading?: boolean }) => {
  const categoryLabel = getLabelFromValue(POST_TYPE, category);
  const formattedDate = formatDate(lastDate);
  const daysLeft = getDaysLeftLabel(lastDate);

  return (
    <Card
      isBlurred
      className={`${jobCard({ isBlurred: true })} relative`}
      isDisabled={!isActive}
      shadow="none"
    >
      <Link
        aria-label={`Open ${title}`}
        className="absolute inset-0 z-10"
        href={`/job/${slug}`}
        prefetch={false}
      />

      <div className="flex items-start gap-3 md:gap-5 w-full">
        <LogoAvatar alt={departmentName} size="xl" src={departmentLogo} />

        <div className="flex-1 min-w-0">
          <h3 className="text-base md:text-lg font-semibold text-foreground">
            {title}
            {!isActive && <JobChip label="Job Expired" type="expired" />}
          </h3>

          <div className="hidden md:inline-flex items-center gap-2 mt-2">
            <p className="text-sm text-default-700">
              Posted by: {departmentName}
            </p>
            <JobChip label={categoryLabel ?? ""} type="category" />
          </div>

          <span className="hidden md:block mt-2 text-sm text-red-700 dark:text-red-300 font-medium">
            Last date: {formattedDate} • {daysLeft}
          </span>
        </div>

        {/* Desktop Actions */}
        <div className="hidden md:flex relative z-20 flex-col items-center justify-center gap-4 self-stretch ml-auto">
          <div className="flex items-center gap-1 text-xs font-medium text-default-600">
            <span>View details</span>
            <ArrowRightIcon className="h-3 w-3" />
          </div>

          <JobCardActions
            isAuthLoading={isAuthLoading}
            isLoggedIn={isLoggedIn}
            jobId={id}
            saved={isSaved}
          />
        </div>
      </div>

      {/* Mobile View */}
      <div className="flex md:hidden items-center justify-between gap-2 mt-3">
        <span className="text-[13px] text-red-700 dark:text-red-300 font-medium">
          Last Date: {formattedDate}
        </span>
        <JobChip label={categoryLabel ?? ""} type="category" />
      </div>

      <div className="md:hidden relative z-20 my-3 flex items-center justify-between gap-3">
        <JobCardActions
          isAuthLoading={isAuthLoading}
          isLoggedIn={isLoggedIn}
          jobId={id}
          saved={isSaved}
        />

        <div className="flex items-center gap-1 text-[11px] md:text-sm font-medium text-default-600">
          <span>View details</span>
          <ArrowRightIcon className="h-3 w-3" />
        </div>
      </div>
    </Card>
  );
};

export default JobCard;
