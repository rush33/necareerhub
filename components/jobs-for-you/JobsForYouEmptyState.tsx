import Link from "next/link";
import { Button } from "@heroui/button";
import { Card } from "@heroui/card";
import { LuMapPin } from "react-icons/lu";

import { STATES } from "@/lib/constants/states";

export default function JobsForYouEmptyState({
  userName,
}: {
  userName: string;
}) {
  return (
    <div className="mx-auto space-y-8 md:px-8">
      <div className="relative mx-auto max-w-3xl overflow-hidden rounded-[28px] border border-slate-200 bg-slate-50/50 p-6 text-center shadow-lg backdrop-blur-md dark:border-white/20 dark:bg-white/[0.02] md:p-8">
        <h1 className="text-xl font-bold tracking-tight text-slate-900 dark:text-white md:text-3xl">
          No exact matches right now for{" "}
          <span className="text-[#9d31bd] dark:text-[#dca0f2]">{userName}</span>
        </h1>

        <p className="mx-auto mt-2 max-w-lg text-xs leading-relaxed text-slate-600 dark:text-slate-400 md:text-base">
          We checked your qualification, age, and state against every open
          posting — nothing matches exactly today. New jobs get added daily, so
          it&apos;s worth checking back.
        </p>
      </div>

      <Card className="mx-auto max-w-3xl space-y-6 rounded-[28px] border border-slate-200/80 bg-white p-8 text-center shadow-[0_8px_30px_rgba(15,23,42,0.04)] dark:border-white/10 dark:bg-[#151124] md:p-12">
        <span className="block animate-bounce text-6xl">💼</span>

        <div className="space-y-2">
          <p className="text-xl font-bold tracking-tight text-slate-800 dark:text-[#ece9ff]">
            Let&apos;s build your matching feed!
          </p>
          <p className="mx-auto mt-2 max-w-md text-sm leading-relaxed text-slate-500 dark:text-slate-400 md:text-base">
            Add more qualifications, certificates to your profile to get more
            eligible jobs
          </p>
        </div>

        <div className="flex flex-col justify-center gap-3 pt-2 sm:flex-row">
          <Button
            as="a"
            className="rounded-2xl px-6 py-3 font-bold shadow-lg shadow-[#9d31bd]/20 transition-all duration-200 dark:shadow-[#e79cff]/20"
            color="primary"
            href="/profile"
          >
            Add Qualifications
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
          Or get started by exploring Jobs in:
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
}
