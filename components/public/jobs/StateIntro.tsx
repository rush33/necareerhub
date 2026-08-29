"use client";
import { Card } from "@heroui/card";
import { motion } from "framer-motion";

type SnapshotData = {
  totalActive: number;
  closingThisWeek: number;
  nextDeadlineText: string;
};

const containerVariants = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: {
      staggerChildren: 0.08,
    },
  },
} as const;

const itemVariants = {
  hidden: { y: 12, opacity: 0 },
  show: {
    y: 0,
    opacity: 1,
    transition: {
      type: "spring" as const,
      stiffness: 140,
      damping: 18,
    },
  },
} as const;

export default function StateIntro({
  state,
  snapshotData,
}: {
  state: string;
  snapshotData?: SnapshotData;
}) {
  const currentYear = new Date().getFullYear();

  const slug = state.toLowerCase().replace(/\s+/g, "-");
  const upcomingText = UPCOMING_JOBS[slug];

  return (
    <Card
      isBlurred
      className="mb-3 md:mb-8 p-3 md:p-6 rounded-2xl dark:text-default-600 border border-default-200 bg-white/50 dark:bg-transparent md:mx-6"
      shadow="none"
    >
      <h1 className="text-base md:text-2xl font-bold mb-1.5 md:mb-3">
        {state} Government Jobs {currentYear} – Current & Upcoming Vacancies
      </h1>

      {snapshotData && (
        <>
          <motion.div
            animate="show"
            className="grid grid-cols-2 md:grid-cols-3 gap-2 md:gap-4 my-2 md:my-4"
            initial="hidden"
            variants={containerVariants}
          >
            {/* Active Vacancies */}
            <motion.div
              className="p-2 md:p-3 rounded-lg md:rounded-xl border border-emerald-500/10 dark:border-emerald-500/20 bg-emerald-500/[0.03] dark:bg-emerald-500/[0.06] flex items-center gap-2 md:gap-3 transition-colors duration-200"
              variants={itemVariants}
              whileHover={{ y: -1, scale: 1.01 }}
            >
              <div className="flex h-7 w-7 md:h-10 md:w-10 items-center justify-center rounded bg-emerald-500/10 dark:bg-emerald-500/20 text-emerald-600 dark:text-emerald-400 shrink-0 text-sm md:text-base">
                💼
              </div>
              <div className="flex flex-col text-left min-w-0">
                <span className="text-base md:text-2xl font-black text-emerald-700 dark:text-emerald-400 tracking-tight leading-none">
                  {snapshotData.totalActive}
                </span>
                <span className="text-[9px] md:text-xs font-bold text-emerald-600/80 dark:text-emerald-500/80 uppercase tracking-wider mt-0.5 md:mt-1 leading-none">
                  Active Jobs
                </span>
              </div>
            </motion.div>

            {/* Closing This Week */}
            <motion.div
              className="p-2 md:p-3 rounded-lg md:rounded-xl border border-amber-500/10 dark:border-amber-500/20 bg-amber-500/[0.03] dark:bg-amber-500/[0.06] flex items-center gap-2 md:gap-3 transition-colors duration-200"
              variants={itemVariants}
              whileHover={{ y: -1, scale: 1.01 }}
            >
              <div className="flex h-7 w-7 md:h-10 md:w-10 items-center justify-center rounded bg-amber-500/10 dark:bg-amber-500/20 text-amber-600 dark:text-amber-400 shrink-0 text-sm md:text-base">
                ⏳
              </div>
              <div className="flex flex-col text-left min-w-0">
                <span className="text-base md:text-2xl font-black text-amber-700 dark:text-amber-400 tracking-tight leading-none">
                  {snapshotData.closingThisWeek}
                </span>
                <span className="text-[9px] md:text-xs font-bold text-amber-600/80 dark:text-amber-500/80 uppercase tracking-wider mt-0.5 md:mt-1 leading-none">
                  Closing Soon
                </span>
              </div>
            </motion.div>

            {/* Next Deadline */}
            <motion.div
              className="col-span-2 md:col-span-1 p-2 md:p-3 rounded-lg md:rounded-xl border border-indigo-500/10 dark:border-indigo-500/20 bg-indigo-500/[0.03] dark:bg-indigo-500/[0.06] flex items-center gap-2 md:gap-3 min-w-0 w-full transition-colors duration-200"
              variants={itemVariants}
              whileHover={{ y: -1, scale: 1.01 }}
            >
              <div className="flex h-7 w-7 md:h-10 md:w-10 items-center justify-center rounded bg-indigo-500/10 dark:bg-indigo-500/20 text-indigo-600 dark:text-indigo-400 shrink-0 text-sm md:text-base">
                📅
              </div>
              <div className="flex flex-col min-w-0 w-full flex-1 text-left">
                <span className="text-[9px] md:text-xs font-bold text-indigo-600 dark:text-indigo-400 uppercase tracking-wider leading-none">
                  Next Deadline
                </span>
                <span
                  className="text-xs md:text-sm font-bold text-indigo-950 dark:text-indigo-200 truncate max-w-full mt-0.5 md:mt-1"
                  title={snapshotData.nextDeadlineText}
                >
                  {snapshotData.nextDeadlineText}
                </span>
              </div>
            </motion.div>
          </motion.div>

          <p className="text-[11px] md:text-sm text-default-600 leading-relaxed font-normal mt-2">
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
