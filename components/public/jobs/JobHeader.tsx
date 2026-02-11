import { Avatar } from "@heroui/avatar";
import { Chip } from "@heroui/chip";
import { Card } from "@heroui/card";

import { JobHeaderProps } from "@/types/job";
import { formatDate, getLabelFromValue } from "@/utils/helpers";
import { POST_TYPE } from "@/lib/constants/postType";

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
        <Avatar
          alt={departmentName}
          className="w-16 h-16"
          radius="full"
          src={departmentLogo}
        />
      </div>

      <div className="flex flex-wrap items-center gap-2 mt-2">
        <p className="text-default-700 text-xs">Posted by: {departmentName}</p>
        <Chip size="sm" variant="flat">
          {getLabelFromValue(POST_TYPE, category)}
        </Chip>
      </div>

      <div className="flex flex-wrap gap-3 mt-4 mb-2">
        <Chip
          className="md:h-8 md:px-2 md:text-sm"
          color="danger"
          size="sm"
          startContent={
            <svg
              className="w-4 h-4 mx-1"
              fill="none"
              stroke="currentColor"
              strokeWidth={2}
              viewBox="0 0 24 24"
            >
              <path
                d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          }
          variant="flat"
        >
          <span className="font-medium">Ends: {formatDate(lastDate)}</span>
        </Chip>

        <Chip
          className="md:h-8 md:px-3 md:text-sm"
          color="success"
          size="sm"
          startContent={
            <svg
              className="w-4 h-4 mx-1"
              fill="none"
              stroke="currentColor"
              strokeWidth={2}
              viewBox="0 0 24 24"
            >
              <path
                d="M3 10h18M7 15h1m4 0h1m-7 4h12a3 3 0 003-3V8a3 3 0 00-3-3H6a3 3 0 00-3 3v8a3 3 0 003 3z"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          }
          variant="flat"
        >
          <span className="font-medium">
            Fee:{" "}
            {applicationFee === 0
              ? "Free for ST/SC"
              : `₹${applicationFee} onwards`}
          </span>
        </Chip>
      </div>

      <p className="mt-2 text-sm !text-gray-700 dark:!text-gray-400">
        {overview}
      </p>
    </Card>
  );
}
