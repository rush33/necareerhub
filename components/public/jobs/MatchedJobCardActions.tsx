"use client";

import Link from "next/link";
import { Button } from "@heroui/button";
import { LuBell, LuBellRing, LuArrowRight } from "react-icons/lu";

import { useJobSaveState } from "./saveJobUi";

type MatchedJobCardActionsProps = {
  isLoggedIn: boolean;
  jobId: string;
  saved: boolean;
  slug: string;
  roleName?: string | null;
};

export default function MatchedJobCardActions({
  isLoggedIn,
  jobId,
  saved,
  slug,
  roleName,
}: MatchedJobCardActionsProps) {
  const { isSaved, loading, toggleSave } = useJobSaveState({
    isLoggedIn,
    jobId,
    saved,
  });

  const detailHref = roleName?.trim()
    ? `/job/${slug}?role=${encodeURIComponent(roleName.trim())}`
    : `/job/${slug}`;

  return (
    <div className="mt-2.5 grid grid-cols-2 gap-2">
      <Button
        className={
          isSaved
            ? "h-8.5 w-full rounded-2xl border border-yellow-400/55 bg-yellow-400/10 text-sm text-yellow-400 dark:border-yellow-400/60 dark:bg-yellow-400/15 dark:text-yellow-300"
            : "h-8.5 w-full rounded-2xl border border-[#9d31bd]/45 bg-[#9d31bd]/10 text-sm text-[#9d31bd] dark:border-[#df9af6]/55 dark:bg-[#df9af6]/15 dark:text-[#f3d0ff]"
        }
        endContent={
          isSaved ? <LuBellRing className="text-yellow-400" /> : <LuBell />
        }
        isDisabled={loading}
        radius="md"
        variant="flat"
        onPress={toggleSave}
      >
        {isSaved ? "Saved" : "Save"}
      </Button>

      <Button
        as={Link}
        className="h-8.5 w-full rounded-2xl text-sm font-medium shadow-[0_3px_8px_rgba(157,49,189,0.14)] dark:shadow-[0_3px_8px_rgba(231,156,255,0.16)]"
        color="primary"
        endContent={<LuArrowRight />}
        href={detailHref}
      >
        View Details
      </Button>
    </div>
  );
}
