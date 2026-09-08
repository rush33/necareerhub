"use client";

import type { FinishJobCard } from "./types";

import {
  motion,
  type LegacyAnimationControls,
  type MotionStyle,
  type PanInfo,
  type TargetAndTransition,
} from "framer-motion";

type SwipeJobCardProps = {
  card: FinishJobCard;
  isTop: boolean;
  isAnimatingAway: boolean;
  index: number;
  style?: MotionStyle;
  animate?: LegacyAnimationControls | TargetAndTransition;
  applyOpacity?: MotionStyle["opacity"];
  passOpacity?: MotionStyle["opacity"];
  onDragEnd?: (
    event: MouseEvent | TouchEvent | PointerEvent,
    info: PanInfo,
  ) => void;
};

export default function SwipeJobCard({
  card,
  isTop,
  isAnimatingAway,
  index,
  style,
  animate,
  applyOpacity,
  passOpacity,
  onDragEnd,
}: SwipeJobCardProps) {
  return (
    <motion.div
      layout
      animate={animate}
      className="absolute inset-0 overflow-hidden rounded-[2rem] border border-slate-200 bg-white shadow-[0_18px_35px_rgba(15,23,42,0.11)] dark:border-white/10 dark:bg-[#26243c]"
      drag={isTop && !isAnimatingAway ? "x" : false}
      dragConstraints={{ left: 0, right: 0 }}
      dragElastic={0.95}
      initial={false}
      style={{
        zIndex: 30 - index,
        ...style,
      }}
      transition={{
        type: "spring",
        stiffness: 320,
        damping: 26,
      }}
      whileDrag={{ scale: 1.01 }}
      onDragEnd={isTop ? onDragEnd : undefined}
    >
      {isTop && (
        <>
          <motion.div
            className="pointer-events-none absolute left-4 top-5 z-20 rounded-full border border-emerald-500/30 bg-emerald-500/15 px-3 py-1 text-xs font-black tracking-[0.16em] text-emerald-700 dark:text-emerald-300"
            style={{ opacity: applyOpacity }}
          >
            APPLY
          </motion.div>
          <motion.div
            className="pointer-events-none absolute right-4 top-5 z-20 rounded-full border border-rose-500/30 bg-rose-500/12 px-3 py-1 text-xs font-black tracking-[0.16em] text-rose-700 dark:text-rose-300"
            style={{ opacity: passOpacity }}
          >
            PASS
          </motion.div>
        </>
      )}

      <div className="relative flex h-full flex-col p-5">
        <div className="space-y-3">
          <div className="flex justify-end">
            <div className="rounded-full bg-emerald-100 px-3 py-1 text-xs font-black tracking-[0.08em] text-emerald-700 dark:bg-emerald-500/20 dark:text-emerald-300">
              {card.match}% Match
            </div>
          </div>

          <div className="flex items-start gap-3">
            <div className="h-12 w-12 shrink-0 overflow-hidden rounded-xl border border-slate-200 bg-white dark:border-white/15 dark:bg-white/95">
              {card.logo ? (
                // eslint-disable-next-line @next/next/no-img-element
                <img
                  alt={card.company}
                  className="h-full w-full object-cover"
                  src={card.logo}
                />
              ) : (
                <div className="flex h-full w-full items-center justify-center text-sm font-black text-slate-500">
                  {card.company.slice(0, 1).toUpperCase()}
                </div>
              )}
            </div>

            <div className="min-w-0">
              <h2 className="line-clamp-2 text-xl font-black leading-tight tracking-[-0.03em] text-slate-900 dark:text-white">
                {card.title}
              </h2>
              {Boolean(
                card.roleName?.trim() &&
                  card.roleName.trim().toLowerCase() !==
                    card.title.trim().toLowerCase(),
              ) && (
                <p className="mt-1 line-clamp-1 text-xs font-bold text-purple-600 dark:text-purple-300">
                  Eligible for: {card.roleName}
                </p>
              )}
              <p className="mt-1 line-clamp-1 text-sm font-semibold text-slate-500 dark:text-slate-300">
                {card.company}
              </p>
            </div>
          </div>
        </div>

        <div className="mt-5 flex flex-wrap gap-2">
          <div className="rounded-full bg-amber-100 px-3 py-1.5 text-sm font-black text-amber-800 dark:bg-amber-400/20 dark:text-amber-200">
            {card.salary}
          </div>
          <div className="rounded-full border border-slate-300 bg-slate-100 px-3 py-1.5 text-xs font-bold text-slate-700 dark:border-slate-500/40 dark:bg-slate-500/20 dark:text-slate-200">
            {card.location}
          </div>
          <div className="rounded-full border border-slate-300 bg-slate-100 px-3 py-1.5 text-xs font-bold text-slate-700 dark:border-slate-500/40 dark:bg-slate-500/20 dark:text-slate-200">
            {card.jobType}
          </div>
        </div>
      </div>
    </motion.div>
  );
}
