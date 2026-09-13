import { Card } from "@heroui/card";
import { FaTelegram, FaWhatsapp } from "react-icons/fa";

import { TELEGRAM_LINK, WHATSAPP_LINK } from "@/lib/constants/constants";

export default function JobsForYouHeader({
  totalMatches,
  soonestDeadline,
  userName,
}: {
  totalMatches: number;
  soonestDeadline: string;
  userName: string;
}) {
  return (
    <div className="relative overflow-hidden rounded-[32px] border border-slate-300 bg-slate-50/50 p-6 backdrop-blur-md dark:border-white/20 dark:bg-white/[0.02] md:p-10">
      <div className="relative flex flex-col justify-between gap-6 md:flex-row md:items-center">
        <div className="space-y-2">
          <h1 className="text-[1.875rem] font-bold leading-tight tracking-tight text-slate-900 dark:text-white md:text-[2.25rem]">
            Job Matches for{" "}
            <span className="text-[#9d31bd] dark:bg-gradient-to-r dark:from-[#dca0f2] dark:to-[#f9d4ff] dark:bg-clip-text dark:text-transparent">
              {userName.split(" ")[0]}
            </span>
          </h1>
          <p className="max-w-xl text-xs leading-relaxed text-slate-600 dark:text-slate-400 md:text-sm">
            We&apos;ve analyzed your qualification, age, experience and
            preferred sectors to find these matching vacancies.
          </p>
        </div>

        <div className="flex w-full shrink-0 flex-col gap-4 md:w-auto md:items-end">
          <div className="grid w-full grid-cols-2 gap-4 md:w-auto">
            <Card className="min-w-[120px] shrink-0 rounded-[20px] border border-slate-300 bg-white/60 p-4 text-center shadow-none dark:border-white/20 dark:bg-white/[0.02] md:min-w-[140px]">
              <span className="block text-2xl font-black text-[#9d31bd] dark:text-[#dca0f2] md:text-3xl">
                {totalMatches}
              </span>
              <span className="mt-1 block text-[10px] font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400 md:text-xs">
                Jobs Found
              </span>
            </Card>

            <Card className="min-w-[120px] shrink-0 rounded-[20px] border border-slate-300 bg-white/60 p-4 text-center shadow-none dark:border-white/20 dark:bg-white/[0.02] md:min-w-[140px]">
              <span className="mx-auto block max-w-[85px] truncate py-1.5 text-sm font-black text-amber-600 dark:text-amber-300 md:max-w-[120px] md:text-base">
                {soonestDeadline}
              </span>
              <span className="mt-1 block text-[10px] font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400 md:text-xs">
                Next Last Date
              </span>
            </Card>
          </div>

          <div className="w-full text-left md:w-auto md:text-right">
            <div className="mt-1 inline-flex items-center gap-3 md:justify-end">
              <p className="text-xs font-semibold text-default-600 md:text-sm">
                Get updates
              </p>
              <a
                className="flex items-center gap-1.5 rounded-full bg-default-100 px-3 py-1.5 text-xs font-medium text-default-600 transition-colors hover:bg-default-200 md:text-sm"
                href={WHATSAPP_LINK}
                rel="noreferrer"
                target="_blank"
              >
                <FaWhatsapp className="h-3.5 w-3.5 text-green-500" />
                WhatsApp
              </a>
              <a
                className="flex items-center gap-1.5 rounded-full bg-default-100 px-3 py-1.5 text-xs font-medium text-default-600 transition-colors hover:bg-default-200 md:text-sm"
                href={TELEGRAM_LINK}
                rel="noreferrer"
                target="_blank"
              >
                <FaTelegram className="h-3.5 w-3.5 text-sky-500" />
                Telegram
              </a>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
