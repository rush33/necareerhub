"use client";

import { Avatar } from "@heroui/avatar";
import { Skeleton } from "@heroui/skeleton";

export default function Loading() {
  return (
    <div className="max-w-7xl mx-auto pb-24 grid grid-cols-1 lg:grid-cols-3 gap-6">
      <div className="lg:col-span-2 space-y-6">
        <div className="hidden md:flex">
          <Skeleton className="h-7 w-20 rounded-lg" />
        </div>

        {/* Job title card */}
        <div className="border border-default-200 rounded-xl p-4 bg-content1">
          <div className="relative">
            {/* Title (leave space for logo like real UI) */}
            <div className="pr-20 space-y-2">
              <Skeleton className="h-6 md:h-7 w-[85%] rounded-lg" />
              <Skeleton className="h-6 md:h-7 w-[60%] rounded-lg" />
              <Skeleton className="h-6 md:h-7 w-[60%] rounded-lg" />
            </div>

            {/* Logo anchored right */}
            <div className="absolute top-0 right-0 flex flex-col items-center gap-2">
              <Skeleton className="rounded-full">
                <Avatar className="w-14 h-14 md:w-16 md:h-16" radius="full" />
              </Skeleton>

              {/* Mobile category chip */}
              <Skeleton className="md:hidden h-4 w-12 rounded-full" />
            </div>
          </div>

          {/* Department + desktop category */}
          <div className="flex items-center gap-2 mt-2">
            <Skeleton className="h-4 w-40 rounded-md" />
            <Skeleton className="h-4 w-40 rounded-md" />

            {/* Desktop category */}
            <Skeleton className="hidden md:inline-flex h-5 w-16 rounded-full" />
          </div>

          {/* Chips row (date, fee, salary) */}
          <div className="flex flex-wrap items-center gap-2 mt-4 mb-2">
            <Skeleton className="h-5 w-28 rounded-full" />
            <Skeleton className="h-5 w-24 rounded-full" />
            <Skeleton className="h-5 w-36 rounded-full" />
          </div>

          {/* Overview */}
          <div className="mt-2 space-y-2">
            {/* Mobile → longer */}
            <div className="block md:hidden space-y-2">
              <Skeleton className="h-3 w-full rounded-md" />
              <Skeleton className="h-3 w-full rounded-md" />
              <Skeleton className="h-3 w-[95%] rounded-md" />
              <Skeleton className="h-3 w-[90%] rounded-md" />
              <Skeleton className="h-3 w-[85%] rounded-md" />
              <Skeleton className="h-3 w-[85%] rounded-md" />
              <Skeleton className="h-3 w-[85%] rounded-md" />
              <Skeleton className="h-3 w-[85%] rounded-md" />
            </div>

            {/* Desktop → shorter */}
            <div className="hidden md:block space-y-2">
              <Skeleton className="h-4 w-full rounded-md" />
              <Skeleton className="h-4 w-[90%] rounded-md" />
              <Skeleton className="h-4 w-[80%] rounded-md" />
            </div>
          </div>
        </div>

        {/* Rest stays same (already solid) */}
        <div className="border border-default-200 rounded-xl p-4 bg-content1">
          <div className="text-default-700 leading-relaxed space-y-4">
            <div className="space-y-2">
              <Skeleton className="h-4 w-full rounded-md" />
              <Skeleton className="h-4 w-full rounded-md" />
              <Skeleton className="h-4 w-5/6 rounded-md" />
            </div>

            <Skeleton className="h-5 w-40 rounded-md" />
            <div className="space-y-2">
              <Skeleton className="h-4 w-full rounded-md" />
              <Skeleton className="h-4 w-4/5 rounded-md" />
            </div>

            <Skeleton className="h-5 w-32 rounded-md" />
            <Skeleton className="h-4 w-full rounded-md" />

            <Skeleton className="h-5 w-52 rounded-md" />
            <div className="space-y-2 pl-5">
              <Skeleton className="h-4 w-3/4 rounded-md" />
              <Skeleton className="h-4 w-2/3 rounded-md" />
              <Skeleton className="h-4 w-1/2 rounded-md" />
            </div>

            <Skeleton className="h-5 w-48 rounded-md" />
            <div className="space-y-2 pl-5">
              <Skeleton className="h-4 w-2/3 rounded-md" />
              <Skeleton className="h-4 w-1/2 rounded-md" />
            </div>

            <Skeleton className="h-5 w-48 rounded-md" />
            <Skeleton className="h-4 w-3/5 rounded-md" />

            <div className="space-y-2 pl-5 mt-2">
              <Skeleton className="h-4 w-1/3 rounded-md" />
              <Skeleton className="h-4 w-1/2 rounded-md" />
              <Skeleton className="h-4 w-2/5 rounded-md" />
            </div>
          </div>
        </div>
      </div>

      {/* Sidebar unchanged */}
      <aside className="hidden lg:block sticky top-36 h-fit">
        <div className="border border-default-200 rounded-xl p-6 bg-content1 space-y-4">
          <Skeleton className="h-6 w-40 rounded-md" />

          <div className="flex flex-wrap gap-3">
            <Skeleton className="h-10 w-44 rounded-lg" />
            <Skeleton className="h-10 w-36 rounded-lg" />
          </div>

          <Skeleton className="h-12 w-full rounded-lg" />
        </div>
      </aside>

      {/* Bottom mobile bar unchanged */}
      <div className="fixed bottom-0 left-0 right-0 z-50 lg:hidden">
        <div className="border-t border-default-200 bg-content1 px-3 py-2">
          <div className="flex items-center gap-2">
            <Skeleton className="h-10 w-10 rounded-full" />
            <Skeleton className="h-10 flex-1 rounded-lg" />
            <Skeleton className="h-10 flex-1 rounded-lg" />
          </div>
        </div>
      </div>
    </div>
  );
}
