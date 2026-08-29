import { useRouter } from "next/navigation";

interface ProfileStatsProps {
  matchedJobsCount: number;
  savedJobsCount: number;
  examsTrackedCount: number;
}

export default function ProfileStats({
  matchedJobsCount,
  savedJobsCount,
  examsTrackedCount,
}: ProfileStatsProps) {
  const router = useRouter();

  return (
    <div className="grid grid-cols-3 rounded-2xl border border-slate-100 dark:border-white/[0.04] bg-slate-50/50 dark:bg-white/[0.01] p-4 text-center divide-x divide-slate-100 dark:divide-white/[0.06] mb-10 shadow-sm">
      <div className="space-y-1">
        <p className="text-2xl font-black tracking-tight text-slate-900 dark:text-[#f2ecff]">
          {matchedJobsCount}
        </p>
        <p className="text-[10px] font-bold uppercase tracking-wider text-slate-500 dark:text-[#b9b2ce]">
          Jobs Matched
        </p>
      </div>

      <button
        className="space-y-1 cursor-pointer hover:opacity-80 focus:outline-none bg-transparent border-0 w-full"
        type="button"
        onClick={() => router.push("/saved")}
      >
        <p className="text-2xl font-black tracking-tight text-slate-900 dark:text-[#f2ecff]">
          {savedJobsCount}
        </p>
        <p className="text-[10px] font-bold uppercase tracking-wider text-slate-500 dark:text-[#b9b2ce]">
          Saved
        </p>
      </button>

      <div className="space-y-1">
        <p className="text-2xl font-black tracking-tight text-slate-900 dark:text-[#f2ecff]">
          {examsTrackedCount}
        </p>
        <p className="text-[10px] font-bold uppercase tracking-wider text-slate-500 dark:text-[#b9b2ce]">
          Exams Tracked
        </p>
      </div>
    </div>
  );
}
