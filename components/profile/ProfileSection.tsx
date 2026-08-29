import { ReactNode } from "react";
import { LuChevronRight } from "react-icons/lu";

interface ProfileSectionProps {
  title: string;
  children: ReactNode;
}

export function ProfileSection({ title, children }: ProfileSectionProps) {
  return (
    <div className="space-y-3">
      <div className="flex items-center gap-2 px-1">
        <div className="h-[2px] w-6 bg-[#9d31bd] dark:bg-[#e293ff]" />
        <h3 className="text-xs font-bold uppercase tracking-[0.2em] text-[#9d31bd] dark:text-[#e293ff]">
          {title}
        </h3>
      </div>

      <div className="rounded-2xl border border-slate-100 dark:border-white/[0.04] bg-white dark:bg-white/[0.01] divide-y divide-slate-100 dark:divide-white/[0.04] overflow-hidden shadow-sm flex flex-col">
        {children}
      </div>
    </div>
  );
}

interface ProfileRowButtonProps {
  label: string;
  value: string;
  onClick: () => void;
  badge?: ReactNode;
}

export function ProfileRowButton({
  label,
  value,
  onClick,
  badge,
}: ProfileRowButtonProps) {
  return (
    <button
      className="w-full text-left flex items-center justify-between p-4 hover:bg-slate-50 dark:hover:bg-white/[0.02] cursor-pointer transition bg-transparent border-0 focus:outline-none"
      type="button"
      onClick={onClick}
    >
      <div className="flex items-center gap-2 shrink-0">
        <span className="text-sm font-medium text-slate-500 dark:text-[#b2a9bf]">
          {label}
        </span>
        {badge}
      </div>
      <div className="flex items-center gap-2 min-w-0 max-w-[65%] ml-auto justify-end">
        <span className="text-sm font-semibold truncate text-right block text-slate-900 dark:text-[#f2ecff]">
          {value}
        </span>
        <LuChevronRight className="h-4 w-4 text-slate-400 shrink-0" />
      </div>
    </button>
  );
}
