import { Avatar } from "@heroui/avatar";
import { Skeleton } from "@heroui/skeleton";

export default function Loading() {
  return (
    <div className="max-w-7xl mx-auto pb-24 grid grid-cols-1 lg:grid-cols-3 gap-6">
      <div className="lg:col-span-2 space-y-6">
        <div className="hidden md:flex">
          <Skeleton className="h-7 w-20 rounded-lg" />
        </div>
        {/* Job title */}
        <div className="border border-default-200 rounded-xl p-4 bg-content1">
          <div className="flex items-start justify-between gap-4">
            {/* Left content */}
            <div className="flex-1">
              {/* Title */}
              <Skeleton className="h-7 w-3/4 rounded-lg" />

              {/* Department + category */}
              <div className="flex flex-wrap items-center gap-2 mt-3">
                <Skeleton className="h-4 w-40 rounded-md" />
                <Skeleton className="h-6 w-20 rounded-full" />
              </div>

              {/* Meta info */}
              <div className="flex flex-wrap items-center gap-2 mt-3">
                <Skeleton className="h-4 w-32 rounded-md" />
                <Skeleton className="h-4 w-28 rounded-md" />
              </div>
            </div>

            {/* Logo */}
            <Skeleton className="rounded-full">
              <Avatar className="w-16 h-16" radius="full" />
            </Skeleton>
          </div>

          {/* Overview */}
          <div className="mt-4 space-y-2">
            <Skeleton className="h-4 w-full rounded-md" />
            <Skeleton className="h-4 w-full rounded-md" />
            <Skeleton className="h-4 w-full rounded-md" />
            <Skeleton className="h-4 w-full rounded-md" />
          </div>
        </div>

        <div className="border border-default-200 rounded-xl p-4 bg-content1">
          <div className="text-default-700 leading-relaxed space-y-4">
            {/* Description paragraph */}
            <div className="space-y-2">
              <Skeleton className="h-4 w-full rounded-md" />
              <Skeleton className="h-4 w-full rounded-md" />
              <Skeleton className="h-4 w-5/6 rounded-md" />
            </div>

            {/* Section: No of posts */}
            <Skeleton className="h-5 w-40 rounded-md" />
            <div className="space-y-2">
              <Skeleton className="h-4 w-full rounded-md" />
              <Skeleton className="h-4 w-4/5 rounded-md" />
            </div>

            {/* Section: Age Limit */}
            <Skeleton className="h-5 w-32 rounded-md" />
            <Skeleton className="h-4 w-full rounded-md" />

            {/* Section: Eligibility Criteria */}
            <Skeleton className="h-5 w-52 rounded-md" />
            <div className="space-y-2 pl-5">
              <Skeleton className="h-4 w-3/4 rounded-md" />
              <Skeleton className="h-4 w-2/3 rounded-md" />
              <Skeleton className="h-4 w-1/2 rounded-md" />
            </div>

            {/* Section: Selection Process */}
            <Skeleton className="h-5 w-48 rounded-md" />
            <div className="space-y-2 pl-5">
              <Skeleton className="h-4 w-2/3 rounded-md" />
              <Skeleton className="h-4 w-1/2 rounded-md" />
            </div>

            {/* Section: Salary & Benefits */}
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

      {/* ACTION SIDEBAR */}
      <aside className="hidden lg:block sticky top-36 h-fit">
        <div className="border border-default-200 rounded-xl p-6 bg-content1 space-y-4">
          {/* Title */}
          <Skeleton className="h-6 w-40 rounded-md" />

          {/* Buttons row */}
          <div className="flex flex-wrap gap-3">
            <Skeleton className="h-10 w-44 rounded-lg" />
            <Skeleton className="h-10 w-36 rounded-lg" />
          </div>

          {/* Save Job */}
          <Skeleton className="h-12 w-full rounded-lg" />
        </div>
      </aside>

      <div className="fixed bottom-0 left-0 right-0 z-50 lg:hidden">
        <div className="border-t border-default-200 bg-content1 px-3 py-2">
          <div className="flex items-center gap-2">
            {/* Bookmark icon */}
            <Skeleton className="h-10 w-10 rounded-full" />

            {/* View Ad */}
            <Skeleton className="h-10 flex-1 rounded-lg" />

            {/* Apply */}
            <Skeleton className="h-10 flex-1 rounded-lg" />
          </div>
        </div>
      </div>
    </div>
  );
}
