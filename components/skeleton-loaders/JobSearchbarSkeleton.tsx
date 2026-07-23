import { Skeleton } from "@heroui/skeleton";

export default function JobsSearchbarSkeleton() {
  return (
    <div className="relative mx-auto w-full max-w-3xl mt-6 lg:mt-0 md:mt-0">
      <div className="absolute -inset-0.5 rounded-2xl blur-xl opacity-20 dark:opacity-40 bg-gradient-to-r from-blue-400/30 via-violet-500/30 to-blue-400/30" />

      <div className="relative flex items-center gap-2 rounded-2xl border border-white/20 dark:border-white/10 bg-white dark:bg-neutral-900/90 backdrop-blur-md p-2">
        <div className="flex-1 flex items-center gap-3 px-3 h-[52px]">
          <Skeleton className="h-5 w-5 rounded-full" />
          <Skeleton className="h-4 w-2/3 rounded-md" />
        </div>

        <Skeleton className="h-[44px] w-[120px] rounded-xl" />
      </div>
    </div>
  );
}
