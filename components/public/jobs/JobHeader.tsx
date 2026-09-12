"use client";

import { Card } from "@heroui/card";

import { JobHeaderProps } from "@/types/job";
import { LuCheck } from "react-icons/lu";
import {
  formatDate,
  formatDateWithTime,
  formatINR,
  getLabelFromValue,
} from "@/utils/helpers";
import { POST_TYPE } from "@/lib/constants/postType";
import { LogoAvatar } from "@/components/heroui/LogoAvatar";
import { JobChip } from "@/components/heroui/JobChip";

import ShareJobButton from "./ShareJobButton";

export default function JobHeader({
  title,
  overview,
  lastDate,
  departmentName,
  departmentLogo,
  category,
  createdAt,
  salaryMax,
  salaryMin,
  roleName,
}: JobHeaderProps) {
  const showRoleName = Boolean(
    roleName?.trim() &&
      roleName.trim().toLowerCase() !== title.trim().toLowerCase(),
  );

  return (
    <Card
      className="border border-slate-300 dark:border-white/20 rounded-[28px] px-6 pt-6 pb-2 bg-slate-50/50 dark:bg-white/[0.02] backdrop-blur-md"
      shadow="none"
    >
      <div className="relative">
        {/* Title */}
        <h1 className="pr-20 text-lg md:text-2xl font-semibold" id="job-title">
          {title}
        </h1>

        {/* Logo (anchored right) */}
        <div className="absolute top-0 right-0 flex flex-col items-center">
          <LogoAvatar
            alt={departmentName}
            height={64}
            size="lg"
            src={departmentLogo}
            width={64}
          />

          {/* Mobile category */}
          <JobChip
            className=" md:hidden text-[10px] px-2 py-0.5"
            label={getLabelFromValue(POST_TYPE, category) ?? ""}
            type="category"
          />
        </div>
      </div>

      <div className="mt-2 text-default-700 text-xs md:text-sm">
        <span>
          Posted by:{" "}
          <span className="font-medium">
            {departmentName} · {formatDate(createdAt)}
          </span>{" "}
        </span>

        {/* Desktop category */}
        <JobChip
          className="hidden md:inline-flex align-middle translate-y-[1px] text-xs px-2 py-0.5 ml-1"
          label={getLabelFromValue(POST_TYPE, category) ?? ""}
          type="category"
        />
      </div>

      <div className="mt-4 mb-2 text-xs md:text-sm">
        <div className="flex">
          <JobChip
            className="w-full justify-center sm:justify-start sm:w-auto"
            label={`Closes: ${formatDateWithTime(lastDate).includes("11:59") ? formatDate(lastDate) : formatDateWithTime(lastDate)}`}
            type="date"
          />

          {salaryMin != 0 && salaryMax != 0 && (
            <JobChip
              className="w-full justify-center sm:justify-start sm:w-auto"
              label={
                salaryMin == salaryMax
                  ? `${formatINR(salaryMax)}`
                  : `${formatINR(salaryMin)} - ${formatINR(salaryMax)}`
              }
              type="payScale"
            />
          )}
        </div>
      </div>

      <p className="mt-2 text-[13px] md:text-base !text-gray-700 dark:!text-white">
        {overview}
      </p>

      {/* {showRoleName && (
        <div className="mt-2 inline-flex items-center gap-1.5 rounded-full border border-purple-400/30 bg-purple-500/10 px-3 py-1">
          <LuCheck className="h-3.5 w-3.5 text-purple-600 dark:text-purple-300" />
          <span className="text-sm font-medium text-purple-700 dark:text-purple-300">
            Eligible for {roleName}
          </span>
        </div>
      )} */}

      {showRoleName && (
        <p className="mt-2 flex items-center gap-2 text-sm font-medium text-purple-700 dark:text-purple-300">
          <span className="h-1.5 w-1.5 rounded-full bg-purple-500" />
          You are eligible for{" "}
          <span className="font-semibold dark:text-fuchsia-400 text-fuchsia-700 underline underline-offset-4 decoration-fuchsia-400/50">
            {roleName}
          </span>
        </p>
      )}

      <div className="mt-4 flex justify-center lg:hidden">
        <ShareJobButton
          className="font-semibold"
          overview={overview}
          title={title}
          variant="mobile"
        />
      </div>
    </Card>
  );
}
