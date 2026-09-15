export default function EmptyFinishState() {
  return (
    <div className="absolute inset-0 flex flex-col items-center justify-center rounded-[2rem] border border-slate-200 bg-white p-6 text-center shadow-[0_18px_35px_rgba(15,23,42,0.08)] dark:border-white/10 dark:bg-[#26243c]">
      <h2 className="text-xl font-black tracking-[-0.03em] text-slate-900 dark:text-white">
        Preparing Matches
      </h2>
      <p className="mt-2 max-w-[220px] text-sm leading-relaxed text-slate-500 dark:text-[#c0b4ce] md:text-base">
        We are analyzing available posts. Tap below to see all matching
        vacancies.
      </p>
    </div>
  );
}
