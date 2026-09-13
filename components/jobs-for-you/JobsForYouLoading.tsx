import { Skeleton } from "@heroui/skeleton";

function MatchedJobCardSkeleton() {
  return (
    <div className="relative flex h-full flex-col justify-between overflow-visible rounded-[28px] border border-slate-300 bg-slate-50/50 p-5 dark:border-white/20 dark:bg-white/[0.02]">
      <Skeleton className="absolute -top-2 right-0 h-6 w-20 rounded-[28px]" />

      <div className="space-y-4">
        <div className="flex items-start gap-4">
          <div className="shrink-0 rounded-2xl bg-slate-50 p-1 dark:bg-white/[0.02]">
            <Skeleton className="h-14 w-14 rounded-xl" />
          </div>

          <div className="min-w-0 flex-1 space-y-1.5 pt-0.5">
            <Skeleton className="h-5 w-[88%] rounded-md md:h-6 md:w-[92%]" />
            <Skeleton className="h-3.5 w-[62%] rounded-md md:h-4 md:w-2/3" />
          </div>
        </div>

        <div className="flex flex-nowrap gap-2 overflow-hidden pt-1">
          <Skeleton className="h-7 w-[45%] shrink-0 rounded-full md:h-8 md:w-[48%]" />
          <Skeleton className="h-7 w-[48%] shrink-0 rounded-full md:h-8 md:w-[44%]" />
        </div>
      </div>

      <div className="mt-2.5 grid grid-cols-2 gap-2">
        <Skeleton className="h-8.5 w-full rounded-2xl" />
        <Skeleton className="h-8.5 w-full rounded-2xl" />
      </div>
    </div>
  );
}

function StatSkeleton() {
  return (
    <div className="shrink-0 rounded-[20px] border border-slate-300 bg-white/60 p-4 text-center shadow-none dark:border-white/20 dark:bg-white/[0.02] md:min-w-[140px]">
      <Skeleton className="mx-auto h-8 w-20 rounded-lg md:h-9 md:w-24" />
      <Skeleton className="mx-auto mt-2 h-3 w-20 rounded-md md:w-24" />
    </div>
  );
}

export default function JobsForYouLoading() {
  return (
    <div
      aria-busy="true"
      aria-label="Loading jobs for you"
      className="mx-auto space-y-10 pb-16 md:px-8"
    >
      <div className="relative overflow-hidden rounded-[32px] border border-slate-300 bg-slate-50/50 p-6 backdrop-blur-md dark:border-white/20 dark:bg-white/[0.02] md:p-10">
        <div className="relative flex flex-col justify-between gap-6 md:flex-row md:items-center">
          <div className="flex-1 space-y-2">
            <div className="space-y-2">
              <Skeleton className="h-8 w-[82%] rounded-lg md:hidden" />
              <Skeleton className="h-8 w-[58%] rounded-lg md:hidden" />
              <Skeleton className="hidden h-9 w-[390px] rounded-lg md:block" />
            </div>

            <div className="space-y-2 pt-1">
              <Skeleton className="h-3.5 w-[92%] rounded-md md:h-4 md:w-[520px]" />
              <Skeleton className="h-3.5 w-[76%] rounded-md md:hidden" />
            </div>
          </div>

          <div className="flex w-full shrink-0 flex-col gap-4 md:w-auto md:items-end">
            <div className="grid w-full grid-cols-2 gap-4 md:w-auto">
              <StatSkeleton />
              <StatSkeleton />
            </div>

            <div className="flex w-full items-center justify-start gap-3 md:justify-end">
              <Skeleton className="h-4 w-16 rounded-md" />
              <Skeleton className="h-8 w-24 rounded-full" />
              <Skeleton className="h-8 w-24 rounded-full" />
            </div>
          </div>
        </div>
      </div>

      <div className="space-y-6">
        <div className="flex items-center justify-between px-1">
          <Skeleton className="h-6 w-64 rounded-lg md:h-7 md:w-80" />
        </div>

        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {Array.from({ length: 6 }).map((_, index) => (
            <MatchedJobCardSkeleton key={index} />
          ))}
        </div>
      </div>

      <div className="relative mt-12 overflow-hidden rounded-[32px] border border-slate-300 bg-slate-50/50 p-8 dark:border-white/20 dark:bg-white/[0.02] md:p-12">
        <div className="relative mx-auto flex max-w-3xl flex-col items-center space-y-6 text-center">
          <Skeleton className="h-12 w-12 rounded-full" />

          <div className="flex w-full flex-col items-center space-y-2">
            <Skeleton className="h-5 w-48 rounded-lg md:h-6 md:w-56" />
            <Skeleton className="h-3.5 w-[88%] rounded-md md:h-4 md:w-[420px]" />
            <Skeleton className="h-3.5 w-[68%] rounded-md md:hidden" />
          </div>

          <Skeleton className="h-11 w-40 rounded-2xl" />
        </div>
      </div>
    </div>
  );
}
