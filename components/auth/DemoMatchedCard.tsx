"use client";

import { motion } from "framer-motion";
import { Card } from "@heroui/card";
import { Dispatch, SetStateAction } from "react";

import { LogoAvatar } from "../heroui/LogoAvatar";

const EXAMPLE_JOB = {
  id: "example",
  title: "Grade III & Grade IV Posts",
  departmentName: "Assam Direct Recruitment Examination (ADRE)",
  departmentLogo: "https://assets.necareerhub.in/government-of-assam.webp",
  lastDate: "2026-10-12",
  isActive: true,
  isLoggedIn: false,
  isSaved: false,
  slug: "example-job",
  category: "state",
  state: "assam",
  createdAt: "2026-10-12",
};

export default function DemoMatchCard({
  setShowLogin,
}: {
  setShowLogin: Dispatch<SetStateAction<boolean>>;
}) {
  return (
    <motion.div
      animate={{ opacity: 1, y: 0 }}
      className="mt-10 md:mt-0"
      initial={{ opacity: 0, y: 20 }}
      transition={{ duration: 0.4, delay: 0.15, ease: "easeOut" }}
    >
      <Card
        className="relative group rounded-[28px] border border-slate-300 dark:border-white/20 bg-slate-50/50 dark:bg-white/[0.02] p-5  hover:-translate-y-1 hover:shadow-xl hover:border-[#9d31bd]/20 dark:hover:border-[#dca0f2]/20 transition-all duration-300 flex flex-col justify-between h-full     overflow-visible"
        isDisabled={!EXAMPLE_JOB.isActive}
        shadow="none"
      >
        <span className="absolute -top-2 right-0 shrink-0 inline-flex items-center rounded-[28px] bg-emerald-50 border border-emerald-200 text-emerald-700 px-2 py-0.5 text-xs md:text-sm font-medium dark:bg-[#052e24] dark:border-emerald-400/25 dark:text-emerald-300">
          95% Match
        </span>

        <span className="absolute -top-2 left-0 shrink-0 inline-flex items-center rounded-[28px]  border-rose-300/40 bg-rose-50 px-2.5 py-1 text-xs md:text-sm font-medium text-rose-700 dark:border-rose-400/20 dark:bg-rose-500/10 dark:text-rose-300">
          Example Match
        </span>
        <div className="space-y-4">
          {/* Top Section: Logo (left), Title and Match Badge (right) */}
          <div className="flex gap-4 items-start">
            <div className="shrink-0 bg-slate-50 dark:bg-white/[0.02] p-1 rounded-2xl shadow-none">
              <LogoAvatar
                alt={EXAMPLE_JOB.departmentName}
                className="rounded-xl"
                size="md"
                src={EXAMPLE_JOB.departmentLogo}
              />
            </div>

            <div className="min-w-0 flex-1 space-y-1.5">
              <div className="flex items-start justify-between gap-2">
                <h3 className="break-words text-base md:text-lg font-semibold leading-snug text-slate-900 dark:text-white group-hover:text-[#9d31bd] dark:group-hover:text-[#dca0f2] transition-colors">
                  {EXAMPLE_JOB.title}
                </h3>
              </div>

              <p className="break-words text-xs md:text-sm text-slate-500 dark:text-[#c1b5ce]">
                {EXAMPLE_JOB.departmentName}
              </p>
            </div>
          </div>

          {/* Badges Row (Salary and Last Date) */}
          <div className="flex flex-wrap gap-2">
            <span className="shrink-0 items-center rounded-full border border-rose-300/40 bg-rose-50 px-2.5 py-1 text-xs md:text-sm font-medium text-rose-700 dark:border-rose-400/20 dark:bg-rose-500/10 dark:text-rose-300">
              Last Date: 24 October 2026
            </span>

            <span className="shrink-0 items-center rounded-full border border-green-400/30 bg-green-100 px-2.5 py-1 text-xs md:text-sm font-medium text-green-800 dark:border-green-400/30 dark:bg-green-400/10 dark:text-green-300">
              Pay: ₹42,000 - ₹90,000
            </span>
            <span className="shrink-0 items-center rounded-full border border-yellow-400/30 bg-yellow-100 px-2.5 py-1 text-xs md:text-sm font-medium text-yellow-800 dark:border-yellow-400/30 dark:bg-yellow-400/10 dark:text-yellow-300">
              Get Reminder
            </span>
          </div>
        </div>
      </Card>
    </motion.div>
  );
}
