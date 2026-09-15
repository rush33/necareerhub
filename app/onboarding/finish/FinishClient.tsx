"use client";

import type { FinishClientProps, FinishJobCard } from "@/types/onboarding";

import { useMemo, useState, useTransition } from "react";
import {
  AnimatePresence,
  motion,
  PanInfo,
  useAnimationControls,
  useMotionValue,
  useTransform,
} from "framer-motion";

import OnboardingBottomBar from "@/components/onboarding/OnboardingBottomBar";

import SwipeActionButtons from "./SwipeActionButtons";
import SwipeJobCard from "./SwipeJobCard";

const SWIPE_THRESHOLD = 110;

export default function FinishClient({
  initialCards,
  hasError = false,
}: FinishClientProps) {
  const [cards, setCards] = useState<FinishJobCard[]>(initialCards);
  const [isPending, startTransition] = useTransition();
  const [isAnimatingAway, setIsAnimatingAway] = useState(false);

  const controls = useAnimationControls();
  const x = useMotionValue(0);
  const rotate = useTransform(x, [-220, 220], [-12, 12]);
  const applyOpacity = useTransform(x, [20, SWIPE_THRESHOLD], [0, 1]);
  const passOpacity = useTransform(x, [-20, -SWIPE_THRESHOLD], [0, 1]);

  const visibleCards = useMemo(() => cards.slice(0, 3), [cards]);
  const topCard = visibleCards[0];

  function recycleTopCard() {
    setCards((prev) => {
      if (prev.length <= 1) return prev;
      const updated = [...prev];
      const first = updated.shift();

      if (first) updated.push(first);

      return updated;
    });
  }

  async function swipeOut(direction: "left" | "right") {
    if (!topCard || isAnimatingAway) return;

    setIsAnimatingAway(true);
    const targetX = direction === "right" ? 520 : -520;
    const targetRotate = direction === "right" ? 18 : -18;

    await controls.start({
      x: targetX,
      rotate: targetRotate,
      transition: { type: "spring", stiffness: 300, damping: 24 },
    });

    recycleTopCard();
    x.set(0);
    controls.set({ x: 0, rotate: 0 });
    setIsAnimatingAway(false);
  }

  function handleDragEnd(
    _: MouseEvent | TouchEvent | PointerEvent,
    info: PanInfo,
  ) {
    const swipePower = info.offset.x + info.velocity.x * 0.25;

    if (swipePower > SWIPE_THRESHOLD) {
      void swipeOut("right");

      return;
    }

    if (swipePower < -SWIPE_THRESHOLD) {
      void swipeOut("left");

      return;
    }

    void controls.start({
      x: 0,
      rotate: 0,
      transition: { type: "spring", stiffness: 360, damping: 30 },
    });
  }

  function handleFinish() {
    startTransition(() => {
      window.location.href = "/jobs-for-you";
    });
  }

  return (
    <div className="text-slate-900 dark:text-white">
      <div className="mx-auto flex w-full max-w-md md:max-w-2xl flex-col">
        <div className="flex-1 px-5 pb-12 pt-10 md:pt-16">
          <div className="space-y-10">
            <motion.div
              animate={{ opacity: 1, y: 0 }}
              className="space-y-4 text-center"
              initial={{ opacity: 0, y: 15 }}
              transition={{ duration: 0.4, ease: "easeOut" }}
            >
              <h1 className="text-4xl font-black leading-[1] tracking-[-0.05em] text-slate-900 dark:text-[#f2efff] md:text-5xl">
                Your feed is ready.
              </h1>
              <p className="mx-auto max-w-[340px] text-sm text-slate-600 dark:text-[#c8bdd5] md:max-w-xl md:text-base">
                Get jobs matched to your qualification, category, and age —
                updated as new ones are posted.
              </p>
            </motion.div>

            <motion.div
              animate={{ opacity: 1, y: 0 }}
              className="mx-auto flex w-full flex-col items-center"
              initial={{ opacity: 0, y: 20 }}
              transition={{ duration: 0.4, delay: 0.1, ease: "easeOut" }}
            >
              <motion.div
                animate={{ y: [0, -8, 0] }}
                className="relative h-[300px] w-[286px] sm:h-[320px] sm:w-[298px] md:h-[336px] md:w-[312px]"
                transition={{
                  duration: 2.4,
                  ease: "easeInOut",
                  repeat: Infinity,
                }}
              >
                {visibleCards.length === 0 ? (
                  <div className="flex h-full w-full flex-col items-center justify-center px-6 text-center">
                    <h2 className="text-xl font-black tracking-[-0.03em] text-slate-900 dark:text-white">
                      {hasError
                        ? "We couldn't load your matches."
                        : "No matching jobs right now."}
                    </h2>
                    <p className="mt-2 max-w-[280px] text-sm leading-relaxed text-slate-500 dark:text-[#c0b4ce] md:text-base">
                      {hasError
                        ? "You can continue to your jobs and check your matches there."
                        : "Don't worry — new jobs are added regularly. You can continue and explore all available jobs."}
                    </p>
                  </div>
                ) : (
                  <AnimatePresence initial={false}>
                    {visibleCards
                      .slice()
                      .reverse()
                      .map((card, reverseIndex) => {
                        const index = visibleCards.length - 1 - reverseIndex;
                        const isTop = index === 0;

                        return (
                          <SwipeJobCard
                            key={`${card.id}-${index}`}
                            animate={isTop ? controls : {}}
                            applyOpacity={applyOpacity}
                            card={card}
                            index={index}
                            isAnimatingAway={isAnimatingAway}
                            isTop={isTop}
                            passOpacity={passOpacity}
                            style={{
                              x: isTop ? x : 0,
                              rotate: isTop ? rotate : index === 1 ? -2.5 : 2.5,
                            }}
                            onDragEnd={isTop ? handleDragEnd : undefined}
                          />
                        );
                      })}
                  </AnimatePresence>
                )}
              </motion.div>

              <div className="w-full max-w-[312px]">
                {visibleCards.length > 0 && (
                  <SwipeActionButtons
                    isAnimatingAway={isAnimatingAway}
                    onApply={() => void swipeOut("right")}
                    onPass={() => void swipeOut("left")}
                  />
                )}
              </div>
            </motion.div>
          </div>
        </div>

        <OnboardingBottomBar
          isCompact
          isFullWidth
          bottomOffsetClass="bottom-4"
          isDisabled={isPending}
          isLoading={isPending}
          nextSubText="Your matches update automatically as new jobs are posted."
          nextText="See My Jobs"
          onNextClick={handleFinish}
        />
      </div>
    </div>
  );
}
