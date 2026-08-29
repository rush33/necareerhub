"use client";

import { LuHeart } from "react-icons/lu";

type SwipeActionButtonsProps = {
  isAnimatingAway: boolean;
  onPass: () => void;
  onApply: () => void;
};

export default function SwipeActionButtons({
  isAnimatingAway,
  onPass,
  onApply,
}: SwipeActionButtonsProps) {
  return (
    <div className="mt-6 w-full">
      <div className="flex items-start justify-center gap-10">
        <div className="flex flex-col items-center gap-2">
          <button
            aria-label="Pass"
            className="flex h-16 w-16 items-center justify-center rounded-full border border-[#c88cdc]/60 bg-[#9d31bd]/10 text-4xl font-light leading-none text-[#dca6ef] shadow-[0_10px_22px_rgba(157,49,189,0.2)] transition hover:scale-[1.03] active:scale-95 disabled:opacity-60"
            disabled={isAnimatingAway}
            type="button"
            onClick={onPass}
          >
            <span className="-mt-1">×</span>
          </button>
          <p className="text-[10px] font-extrabold tracking-[0.18em] text-slate-400">
            REJECT
          </p>
        </div>

        <div className="flex flex-col items-center gap-2">
          <button
            aria-label="Auto apply"
            className="flex h-16 w-16 items-center justify-center rounded-full border border-[#df9af6]/60 bg-gradient-to-br from-[#9d31bd] to-[#d98cff] text-3xl text-white shadow-[0_12px_26px_rgba(157,49,189,0.35)] transition hover:scale-[1.03] active:scale-95 disabled:opacity-60"
            disabled={isAnimatingAway}
            type="button"
            onClick={onApply}
          >
            <LuHeart />
          </button>
          <p className="text-[10px] font-extrabold tracking-[0.14em] text-slate-400">
            APPLY
          </p>
        </div>
      </div>
    </div>
  );
}
