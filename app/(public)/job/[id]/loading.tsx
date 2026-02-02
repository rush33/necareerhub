import { Skeleton } from "@heroui/skeleton";

export default function Loading() {
  return (
    <section className="w-full py-10">
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 space-y-8">
        {/* Job title */}
        <div className="space-y-3">
          <Skeleton className="h-8 w-3/4 rounded-lg" />
          <Skeleton className="h-4 w-1/3 rounded-md" />
        </div>

        {/* Meta info */}
        <div className="flex flex-wrap gap-4">
          <Skeleton className="h-5 w-32 rounded-md" />
          <Skeleton className="h-5 w-40 rounded-md" />
          <Skeleton className="h-5 w-28 rounded-md" />
        </div>

        {/* Divider */}
        <Skeleton className="h-px w-full" />

        {/* Important dates / eligibility */}
        <div className="space-y-4">
          <Skeleton className="h-6 w-48 rounded-md" />
          <div className="space-y-2">
            <Skeleton className="h-4 w-full rounded-md" />
            <Skeleton className="h-4 w-11/12 rounded-md" />
            <Skeleton className="h-4 w-10/12 rounded-md" />
          </div>
        </div>

        {/* Application process */}
        <div className="space-y-4">
          <Skeleton className="h-6 w-56 rounded-md" />
          <div className="space-y-2">
            <Skeleton className="h-4 w-full rounded-md" />
            <Skeleton className="h-4 w-11/12 rounded-md" />
            <Skeleton className="h-4 w-9/12 rounded-md" />
          </div>
        </div>

        {/* Buttons */}
        <div className="flex gap-4 pt-4">
          <Skeleton className="h-10 w-40 rounded-xl" />
          <Skeleton className="h-10 w-32 rounded-xl" />
        </div>
      </div>
    </section>
  );
}
