import { Button } from "@heroui/button";
import { Card } from "@heroui/card";
import Link from "next/link";
import React from "react";
import { LuMapPin, LuSparkles, LuCircleCheck } from "react-icons/lu";

import { STATES } from "@/lib/constants/states";

const PERKS = [
  "Matched to your qualification, age & state automatically",
  "New eligible jobs land in your feed the moment they're posted",
  "No more scrolling through postings you don't qualify for",
];

const JobsForYouUpgradeEmptyState = () => {
  return (
    <div className="mx-auto space-y-8 md:px-8">
      <div className="relative mx-auto max-w-3xl overflow-hidden rounded-[28px] border border-slate-200 bg-slate-50/50 p-6 text-center shadow-lg backdrop-blur-md dark:border-white/20 dark:bg-white/[0.02] md:p-8">
        <h1 className="text-xl font-bold tracking-tight text-slate-900 dark:text-white md:text-3xl">
          Stop searching for eligible jobs. Let jobs find you.
        </h1>

        <p className="mx-auto mt-2 max-w-lg text-sm leading-relaxed text-slate-600 dark:text-slate-400 md:text-base">
          You&apos;re one of the first to get early access — but your feed is
          empty until you finish setting it up.
        </p>
      </div>

      <Card className="mx-auto max-w-3xl space-y-6 rounded-[28px] border border-slate-200/80 bg-white p-8 text-center shadow-[0_8px_30px_rgba(15,23,42,0.04)] dark:border-white/10 dark:bg-[#151124] md:p-12">
        <span className="block animate-bounce text-6xl">🎯</span>

        <div className="space-y-2">
          <p className="text-xl font-bold tracking-tight text-slate-800 dark:text-[#ece9ff]">
            2 minutes to your matching jobs
          </p>
          <p className="mx-auto mt-2 max-w-md text-sm leading-relaxed text-slate-500 dark:text-slate-400 md:text-base">
            Add a few details, get jobs picked for you.
          </p>
        </div>

        <ul className="mx-auto flex max-w-md flex-col gap-2.5 text-left">
          {PERKS.map((perk) => (
            <li
              key={perk}
              className="flex items-start gap-2.5 text-sm text-slate-600 dark:text-slate-300"
            >
              <LuCircleCheck className="mt-0.5 h-4 w-4 shrink-0 text-[#9d31bd] dark:text-[#e79cff]" />
              {perk}
            </li>
          ))}
        </ul>

        <div className="flex flex-col justify-center gap-3 pt-2 sm:flex-row">
          <Button
            as="a"
            className="rounded-2xl px-6 py-3 font-bold shadow-lg shadow-[#9d31bd]/20 transition-all duration-200 dark:shadow-[#e79cff]/20"
            color="primary"
            href="/onboarding/profile"
          >
            Unlock My Job Matches
          </Button>
          <Button
            as="a"
            className="rounded-2xl bg-slate-100 px-6 py-3 font-bold text-slate-700 transition-all duration-200 hover:bg-slate-200 dark:bg-white/[0.05] dark:text-[#efeaff] dark:hover:bg-white/[0.1]"
            href="/"
          >
            Browse All Jobs
          </Button>
        </div>
      </Card>

      <div className="mx-auto mb-16 max-w-3xl space-y-4 rounded-[28px] border border-slate-100 bg-slate-50 p-6 dark:border-white/20 dark:bg-white/[0.01] md:p-8">
        <p className="text-center text-xs font-bold uppercase tracking-widest text-slate-400 dark:text-slate-500">
          Or browse jobs by state:
        </p>
        <div className="flex flex-wrap justify-center gap-2">
          {STATES.map((state) => (
            <Link
              key={state.id}
              className="inline-flex items-center gap-1.5 rounded-full border border-slate-200 bg-white px-4 py-2 text-xs font-bold text-slate-700 shadow-sm transition-all duration-200 hover:border-[#9d31bd]/30 hover:bg-[#9d31bd]/5 hover:text-[#9d31bd] dark:border-white/20 dark:bg-white/[0.02] dark:text-[#c1b5ce] dark:hover:border-[#dca0f2]/30 dark:hover:bg-[#dca0f2]/5 dark:hover:text-white"
              href={`/${state.slug}-govt-jobs`}
            >
              <LuMapPin className="h-3.5 w-3.5 shrink-0" />
              {state.name}
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
};

export default JobsForYouUpgradeEmptyState;
