"use client";
import { LockClosedIcon } from "@heroicons/react/24/solid";
import { Button } from "@heroui/button";
import Link from "next/link";

export function EligibleJobsTeaser() {
  return (
    <div className="rounded-2xl border border-purple-300 px-6 py-4 flex items-center justify-between gap-4 flex-wrap">
      <p className="text-base font-medium flex items-center gap-2 ">
        <LockClosedIcon className="h-4 w-4 text-purple-500 shrink-0" />
        <span className="blur-[4px] select-none font-extrabold text-3xl md:text-4xl md:blur-[5px]">
          13
        </span>
        <span>more jobs match your qualification — unlock to see them</span>
      </p>
      <Button
        as={Link}
        className="    rounded-2xl
    bg-purple-900
    text-fuchsia-100
    border border-fuchsia-800/50
    font-semibold
    px-7 py-3
    transition-colors duration-200"
        color="secondary"
        href="/login"
      >
        Unlock Eligible Jobs
      </Button>
    </div>
  );
}
