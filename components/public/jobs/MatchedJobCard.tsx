import { Card } from "@heroui/card";
import { LuBadgeDollarSign, LuCalendar } from "react-icons/lu";

import { LogoAvatar } from "@/components/heroui/LogoAvatar";
import { JobCardProps } from "@/types/job";
import { formatDate } from "@/utils/helpers";

import MatchedJobCardActions from "./MatchedJobCardActions";

type MatchedJobCardProps = {
  job: JobCardProps;
  matchScore: number;
  salary: string;
};

export default function MatchedJobCard({
  job,
  matchScore,
  salary,
}: MatchedJobCardProps) {
  const formattedDate = formatDate(job.lastDate);
  const showRoleName = Boolean(
    job.roleName?.trim() &&
      job.roleName.trim().toLowerCase() !== job.title.trim().toLowerCase(),
  );

  return (
    <Card
      className="
    relative group
    rounded-[28px]
    border border-slate-300 dark:border-white/15
    bg-slate-50
    dark:bg-[#12121c]/95
    p-5
    hover:-translate-y-1
    hover:shadow-xl
    hover:border-[#9d31bd]/30
    dark:hover:border-[#dca0f2]/30
    transition-all duration-300
    flex flex-col justify-between
    h-full
    overflow-visible
  "
      isDisabled={!job.isActive}
      shadow="none"
    >
      <span className="absolute -top-2 right-0 shrink-0 inline-flex items-center rounded-[28px] bg-emerald-50 border border-emerald-200 text-emerald-700 px-2 py-0.5 text-xs md:text-sm font-medium dark:bg-[#052e24] dark:border-emerald-400/25 dark:text-emerald-300">
        {matchScore}% Match
      </span>
      <div className="space-y-4">
        {/* Top Section: Logo (left), Title and Match Badge (right) */}
        <div className="flex gap-4 items-start">
          <div className="shrink-0 bg-slate-50 dark:bg-white/[0.02] p-1 rounded-2xl shadow-none">
            <LogoAvatar
              alt={job.departmentName}
              className="rounded-xl"
              size="md"
              src={job.departmentLogo}
            />
          </div>

          <div className="min-w-0 flex-1 space-y-1.5 cursor-default">
            <div className="flex items-start justify-between gap-2">
              <h3 className="break-words text-base lg:text-lg font-semibold leading-snug text-slate-900 dark:text-white group-hover:text-[#9d31bd] dark:group-hover:text-[#dca0f2] transition-colors">
                {job.title}
              </h3>
            </div>

            <p className="break-words text-xs lg:text-[13px] text-slate-500 dark:text-[#c1b5ce]">
              {job.departmentName}
            </p>
          </div>
        </div>

        {/* Badges Row (Salary and Last Date) */}
        <div className="flex flex-nowrap gap-2 pt-1">
          <span className="inline-flex shrink-0 items-center whitespace-nowrap rounded-full border border-rose-300/40 bg-rose-50 px-2.5 py-1 text-xs lg:text-[13px] font-medium text-rose-700 dark:border-rose-400/20 dark:bg-rose-500/10 dark:text-rose-300">
            <LuCalendar className="mr-1" />
            {formattedDate}
          </span>

          <span className="inline-flex shrink-0 items-center whitespace-nowrap rounded-full border border-green-400/30 bg-green-100 px-2.5 py-1 text-xs lg:text-[13px] font-medium text-green-800 dark:border-green-400/30 dark:bg-green-400/10 dark:text-green-300">
            <LuBadgeDollarSign className="mr-1" />
            {salary}
          </span>
        </div>
      </div>

      {/* Actions (Save and Details) */}
      <div className="border-slate-100 dark:border-white/20 mt-2">
        <MatchedJobCardActions
          isLoggedIn={job.isLoggedIn}
          jobId={job.id}
          roleName={job.roleName}
          saved={job.isSaved}
          slug={job.slug}
        />
      </div>
    </Card>
  );
}
