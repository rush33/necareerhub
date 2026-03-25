import Link from "next/link";
import { ArrowRightIcon } from "@heroicons/react/24/outline";
import { Card } from "@heroui/card";
import { Button } from "@heroui/button";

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

const JobCard = ({
  slug,
  title,
  category,
  lastDate,
  departmentLogo,
  departmentName,
  isActive,
}: JobCardProps) => {
  const categoryLabel = getLabelFromValue(POST_TYPE, category);
  const formattedDate = formatDate(lastDate);

  return (
    <Card
      isBlurred
      as={Link}
      className={jobCard({ isBlurred: true })}
      href={`/job/${slug}`}
      isDisabled={!isActive}
      shadow="none"
    >
      <div className="flex items-start gap-3 md:gap-4">
        <LogoAvatar alt={departmentName} size="xl" src={departmentLogo} />
        <div className="flex-1 min-w-0">
          <h3 className="text-base md:text-lg font-semibold text-foreground">
            {title}
            {!isActive && <JobChip label="Job Expired" type="expired" />}
          </h3>

          <div className="hidden md:flex flex-wrap items-center gap-2 mt-2">
            <p className="text-sm text-default-600">
              Posted by: {departmentName}
            </p>
            <JobChip label={categoryLabel ?? ""} type="category" />
          </div>

          <span className="hidden md:block mt-2 text-sm text-danger-600 font-medium">
            Last date: {formattedDate} • {getDaysLeftLabel(lastDate)}
          </span>
        </div>
      </div>

      {/* Mobile metadata */}
      <div className="flex md:hidden items-center justify-between gap-2 mt-3">
        <span className="text-xs text-danger-600 font-medium">
          Last Date: {formattedDate}
        </span>
        <JobChip label={categoryLabel ?? ""} type="category" />
      </div>

      <Button
        as="div"
        className="mt-1 md:mt-0 font-medium text-default-600 md:font-normal pointer-events-none"
        endContent={<ArrowRightIcon className="h-3 w-3" />}
        size="sm"
        variant="light"
      >
        View details
      </Button>
    </Card>
  );
};

export default JobCard;
