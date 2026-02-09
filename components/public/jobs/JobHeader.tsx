import { Avatar } from "@heroui/avatar";
import { Chip } from "@heroui/chip";

import { JobHeaderProps } from "@/types/job";
import { formatDate, getLabelFromValue, timeAgo } from "@/utils/helpers";
import { POST_TYPE } from "@/lib/constants/postType";

export default function JobHeader({
  title,
  overview,
  lastDate,
  departmentName,
  departmentLogo,
  createdAt,
  category,
  minQualification,
}: JobHeaderProps) {
  return (
    <div className="border border-default-200 rounded-xl p-4 bg-content1">
      <div className="flex items-start justify-between gap-4">
        <div>
          <h1 className="text-2xl font-semibold">{title}</h1>

          <div className="flex flex-wrap items-center gap-2 mt-3">
            <p className="text-default-600 mt-1">{departmentName}</p>
            <Chip size="sm" variant="flat">
              {getLabelFromValue(POST_TYPE, category)}
            </Chip>
          </div>

          <div className="flex flex-wrap items-center gap-2 mt-3">
            <span className="text-sm text-danger-600 font-medium">
              Last Date: {formatDate(lastDate)}
            </span>
            <span className="text-sm text-default-600">
              • Posted {timeAgo(createdAt)}
            </span>
            <span className="text-sm text-default-600">
              • Eligibility: {minQualification}
            </span>
          </div>
        </div>

        <Avatar
          alt={departmentName}
          className="w-16 h-16"
          classNames={{
            base: "bg-content2",
            img: "object-fill",
          }}
          radius="sm"
          src={departmentLogo}
        />
      </div>

      <p className="mt-4">{overview}</p>
    </div>
  );
}
