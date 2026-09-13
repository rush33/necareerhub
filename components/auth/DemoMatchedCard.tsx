"use client";

import { motion } from "framer-motion";
import { Card } from "@heroui/card";
import { Button } from "@heroui/button";
import { LuArrowRight, LuBell } from "react-icons/lu";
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
                <h3 className="break-words text-lg md:text-lg font-semibold leading-snug text-slate-900 dark:text-white group-hover:text-[#9d31bd] dark:group-hover:text-[#dca0f2] transition-colors">
                  {EXAMPLE_JOB.title}
                </h3>
              </div>

              <p className="break-words text-sm md:text-sm text-slate-500 dark:text-[#c1b5ce]">
                {EXAMPLE_JOB.departmentName}
              </p>
            </div>
          </div>

          {/* Badges Row (Salary and Last Date) */}
          <div className="flex flex-nowrap gap-2 pt-1">
            <span className="inline-flex shrink-0 items-center whitespace-nowrap rounded-full border border-rose-300/40 bg-rose-50 px-2.5 py-1 text-xs md:text-sm font-medium text-rose-700 dark:border-rose-400/20 dark:bg-rose-500/10 dark:text-rose-300">
              Last Date: 24 October 2026
            </span>

            <span className="inline-flex shrink-0 items-center whitespace-nowrap rounded-full border border-green-400/30 bg-green-100 px-2.5 py-1 text-xs md:text-sm font-medium text-green-800 dark:border-green-400/30 dark:bg-green-400/10 dark:text-green-300">
              Pay: ₹42,000 - ₹90,000
            </span>
          </div>
        </div>

        {/* Actions (Save and Details) */}
        <div className="border-slate-100 dark:border-white/20 mt-2">
          <div className="mt-2.5 grid grid-cols-2 gap-2">
            <Button
              className="h-8.5 w-full rounded-2xl border border-[#9d31bd]/45 bg-[#9d31bd]/10 text-[#9d31bd] dark:border-[#e79cff]/55 dark:bg-[#e79cff]/15 dark:text-[#e79cff] text-xs md:text-sm"
              endContent={<LuBell />}
              radius="md"
              variant="flat"
              onClick={() => setShowLogin(true)}
            >
              Last Date Reminder
            </Button>

            <Button
              className="h-8.5 w-full rounded-2xl text-xs font-medium shadow-[0_3px_8px_rgba(157,49,189,0.14)] md:text-sm"
              color="primary"
              endContent={<LuArrowRight />}
              onClick={() => setShowLogin(true)}
            >
              View Details
            </Button>
          </div>
        </div>
      </Card>
    </motion.div>
  );
}
