"use client";
import { Card } from "@heroui/card";

type SnapshotData = {
  totalActive: number;
  closingThisWeek: number;
  nextDeadlineText: string;
};

export default function StateIntro({
  state,
  snapshotData,
}: {
  state: string;
  snapshotData?: SnapshotData;
}) {
  const currentYear = new Date().getFullYear();

  return (
    <Card
      isBlurred
      className="mb-12 md:p-6 py-3 px-4 rounded-2xl dark:text-default-600 border border-default-200 bg-white/50 dark:bg-transparent md:mx-6"
      shadow="none"
    >
      <h1 className="text-lg md:text-2xl font-bold mb-2">
        Upcoming {state} Govt Jobs {currentYear} – Active Vacancies & Alerts
      </h1>

      {snapshotData && (
        <>
          <div className="grid grid-cols-3 gap-2 md:gap-6 border-y border-default-200/60 py-4 md:py-6 my-3 bg-default-50/50 rounded-xl px-3 md:px-6">
            {/* Active Vacancies */}
            <div className="flex flex-col items-center md:flex-row md:items-start gap-2 md:gap-4 text-center md:text-left">
              <div className="hidden md:flex h-14 w-14 items-center justify-center rounded-xl bg-green-500/20 shrink-0 text-xl">
                ✅
              </div>
              <div className="flex flex-col">
                <span className="text-2xl md:text-4xl font-black text-foreground tracking-tight leading-none">
                  {snapshotData.totalActive}
                </span>
                <span className="text-[10px] md:text-sm font-semibold text-default-700 leading-tight mt-1">
                  Active Jobs
                </span>
              </div>
            </div>

            {/* Closing This Week */}
            <div className="flex flex-col items-center md:flex-row md:items-start gap-2 md:gap-4 text-center md:text-left">
              <div className="hidden md:flex h-14 w-14 items-center justify-center rounded-xl bg-green-500/20 shrink-0 text-xl">
                ⏳
              </div>
              <div className="flex flex-col">
                <span className="text-2xl md:text-4xl font-black text-foreground tracking-tight leading-none">
                  {snapshotData.closingThisWeek}
                </span>
                <span className="text-[10px] md:text-sm font-semibold text-default-700 leading-tight mt-1">
                  Closing Soon
                </span>
              </div>
            </div>

            {/* Next Deadline */}
            <div className="flex flex-col items-center md:flex-row md:items-start gap-2 md:gap-4 text-center md:text-left min-w-0">
              <div className="hidden md:flex h-14 w-14 items-center justify-center rounded-xl bg-green-500/20 shrink-0 text-xl">
                📅
              </div>
              <div className="flex flex-col min-w-0">
                <span className="text-[10px] md:text-xs font-semibold text-default-500 uppercase tracking-wider">
                  Next Deadline
                </span>
                <span
                  className="text-sm md:text-lg font-bold text-foreground truncate max-w-full mt-1"
                  title={snapshotData.nextDeadlineText}
                >
                  {snapshotData.nextDeadlineText}
                </span>
              </div>
            </div>
          </div>

          <p className="text-xs md:text-sm text-default-600 leading-relaxed font-normal">
            There are currently{" "}
            <strong>{snapshotData.totalActive} active notifications</strong> for
            upcoming government jobs in {state}, with{" "}
            <strong>
              {snapshotData.closingThisWeek} deadlines approaching this week
            </strong>
            . Check requirements before applying.
          </p>
        </>
      )}
    </Card>
  );
}
