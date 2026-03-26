import { Card } from "@heroui/card";

import { JobHeaderProps } from "@/types/job";
import {
  formatDateWithTime,
  formatINR,
  getLabelFromValue,
} from "@/utils/helpers";
import { POST_TYPE } from "@/lib/constants/postType";
import { LogoAvatar } from "@/components/heroui/LogoAvatar";
import { JobChip } from "@/components/heroui/JobChip";

export default function JobHeader({
  title,
  overview,
  lastDate,
  departmentName,
  departmentLogo,
  category,
  applicationFee,
  salaryMax,
  salaryMin,
}: JobHeaderProps) {
  return (
    <Card
      className="border border-default-100 rounded-xl p-4 bg-content1"
      shadow="none"
    >
      <div className="flex justify-between gap-4">
        <h1 className="flex-1 text-lg md:text-2xl font-semibold">{title}</h1>
        <div className="relative flex flex-col items-center">
          <div className="relative flex flex-col items-center">
            <LogoAvatar
              alt={departmentName}
              height={64}
              size="lg"
              src={departmentLogo}
              width={64}
            />

            <div className="mt-2 md:absolute md:-bottom-8">
              <JobChip
                label={getLabelFromValue(POST_TYPE, category) ?? ""}
                type="category"
              />
            </div>
          </div>
        </div>
      </div>

      <div className="flex flex-wrap items-center gap-2 mt-2">
        <p className="text-default-700 text-xs md:text-sm">
          Posted by: {departmentName}
        </p>
      </div>

      <div className="flex flex-wrap gap-3 mt-4 mb-2">
        <JobChip
          label={`Closes: ${formatDateWithTime(lastDate)}`}
          type="date"
        />

        <JobChip
          label={`Fee: ${applicationFee === 0 ? "Free for ST/SC" : `${formatINR(applicationFee)} +`}`}
          type="fee"
        />

        {salaryMin != null && salaryMax != null && (
          <JobChip
            label={`Pay Scale: ${formatINR(salaryMin)} - ${formatINR(salaryMax)}`}
            type="payScale"
          />
        )}
      </div>

      <p className="mt-2 text-[13px] md:text-sm !text-gray-700 dark:!text-white">
        {overview}
      </p>
    </Card>
  );
}
