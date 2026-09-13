import { Button } from "@heroui/button";
import Link from "next/link";
import { LuSearch } from "react-icons/lu";

export default function JobsForYouExplore() {
  return (
    <div className="relative mt-12 overflow-hidden rounded-[32px] border border-slate-300 bg-slate-50/50 p-8 dark:border-white/20 dark:bg-white/[0.02] md:p-12">
      <div className="pointer-events-none absolute bottom-0 right-0 h-40 w-40 rounded-full bg-purple-500/5 blur-3xl" />

      <div className="relative mx-auto max-w-3xl space-y-6 text-center">
        <div className="mx-auto inline-flex h-12 w-12 items-center justify-center rounded-full bg-[#9d31bd]/10 text-[#9d31bd] dark:bg-[#dca0f2]/10 dark:text-[#dca0f2]">
          <LuSearch className="h-6 w-6" />
        </div>

        <div className="space-y-2">
          <h3 className="text-[1.125rem] font-bold tracking-tight text-slate-900 dark:text-white md:text-[1.375rem]">
            Explore Other Jobs
          </h3>
          <p className="mx-auto max-w-lg text-xs font-medium leading-relaxed text-slate-500 dark:text-[#c1b5ce] md:text-sm">
            Explore our comprehensive listing of North East government
            vacancies.
          </p>
        </div>

        <div className="pt-2">
          <Button
            as={Link}
            className="rounded-2xl bg-slate-900 px-8 py-4 font-bold text-white shadow-lg transition-all duration-300 hover:bg-slate-800 dark:bg-white dark:text-slate-900 dark:hover:bg-slate-200"
            href="/"
          >
            View All Jobs →
          </Button>
        </div>
      </div>
    </div>
  );
}
