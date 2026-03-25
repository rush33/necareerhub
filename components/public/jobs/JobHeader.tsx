import { Card } from "@heroui/card";

import { JobHeaderProps } from "@/types/job";
import {
  formatDate,
  formatDateWithTime,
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
}: JobHeaderProps) {
  return (
    <Card
      className="border border-default-100 rounded-xl p-4 bg-content1"
      shadow="none"
    >
      <div className="flex justify-between gap-4">
        <h1 className="flex-1 text-lg md:text-2xl font-semibold">{title}</h1>
        <LogoAvatar
          alt={departmentName}
          height={64}
          size="lg"
          src={departmentLogo}
          width={64}
        />
      </div>

      <div className="flex flex-wrap items-center gap-2 mt-2">
        <p className="text-default-700 text-sm">Posted by: {departmentName}</p>
        <JobChip
          label={getLabelFromValue(POST_TYPE, category) ?? ""}
          type="category"
        />
      </div>

      <div className="flex flex-wrap gap-3 mt-4 mb-2">
        <JobChip
          label={`Closes: ${formatDateWithTime(lastDate)}`}
          type="date"
        />

        <JobChip
          label={`Fee: ${applicationFee === 0 ? "Free for ST/SC" : `₹${applicationFee} onwards`}`}
          type="fee"
        />
      </div>

      <p className="mt-2 text-[13px] md:text-sm !text-gray-700 dark:!text-white">
        {overview}
      </p>
    </Card>
  );
}
