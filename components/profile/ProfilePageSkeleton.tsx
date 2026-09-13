import { Skeleton } from "@heroui/skeleton";

export default function ProfilePageSkeleton() {
  return (
    <div className="mx-auto max-w-lg md:max-w-2xl px-4 py-8 text-slate-900 dark:text-[#f2ecff]">
      <div className="flex flex-col items-center gap-6 mt-6">
        <Skeleton className="h-28 w-28 rounded-full bg-slate-200 dark:bg-white/10" />
        <Skeleton className="h-8 w-44 rounded-lg bg-slate-200 dark:bg-white/10" />
        <Skeleton className="h-4 w-28 rounded bg-slate-200 dark:bg-white/10" />
      </div>
      <div className="mt-10 space-y-6">
        <Skeleton className="h-24 w-full rounded-2xl bg-slate-200 dark:bg-white/10" />
        <Skeleton className="h-16 w-full rounded-2xl bg-slate-200 dark:bg-white/10" />
        <Skeleton className="h-48 w-full rounded-2xl bg-slate-200 dark:bg-white/10" />
      </div>
    </div>
  );
}
