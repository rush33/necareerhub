import { Card } from "@heroui/card";
import { Skeleton } from "@heroui/skeleton";

import { jobCard } from "@/components/heroui/primitives";

export default function JobCardSkeleton() {
  return (
    <Card
      isBlurred
      className={`${jobCard({ isBlurred: true })} relative p-4`} // Added p-4 to mimic standard card padding
      shadow="none"
    >
      <div className="flex items-start gap-3 md:gap-5 w-full">
        {/* Avatar Skeleton (size="xl" in HeroUI is typically 56px / w-14 h-14) */}
        <Skeleton className="w-14 h-14 rounded-full shrink-0" />

        <div className="flex-1 min-w-0">
          {/* Title Skeleton */}
          <Skeleton className="h-6 w-3/4 rounded-lg md:h-7" />

          {/* Desktop Subtitle & Chip */}
          <div className="hidden md:inline-flex items-center gap-2 mt-2 w-full">
            <Skeleton className="h-4 w-1/3 rounded-md" />
            <Skeleton className="h-6 w-20 rounded-full" />
          </div>

          {/* Desktop Last Date */}
          <Skeleton className="hidden md:block mt-3 h-4 w-2/5 rounded-md" />
        </div>

        {/* Desktop Actions */}
        <div className="hidden md:flex relative z-20 flex-col items-center justify-center gap-4 self-stretch ml-auto">
          {/* View Details Text Skeleton */}
          <Skeleton className="h-3 w-16 rounded-md" />
          {/* Button Skeleton */}
          <Skeleton className="h-8 w-24 rounded-lg" />
        </div>
      </div>

      {/* Mobile View Subtitle */}
      <div className="flex md:hidden items-center justify-between gap-2 mt-4">
        {/* Mobile Last Date */}
        <Skeleton className="h-4 w-2/5 rounded-md" />
        {/* Mobile Chip */}
        <Skeleton className="h-5 w-20 rounded-full" />
      </div>

      {/* Mobile Actions */}
      <div className="md:hidden relative z-20 mt-4 mb-1 flex items-center justify-between gap-3">
        {/* Button Skeleton */}
        <Skeleton className="h-8 w-24 rounded-lg" />
        {/* View Details Text Skeleton */}
        <Skeleton className="h-3 w-20 rounded-md" />
      </div>
    </Card>
  );
}
