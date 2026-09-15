"use client";

import type { OnboardingBottomBarProps } from "@/types/onboarding";

import { Button } from "@heroui/button";
import { LuArrowLeft } from "react-icons/lu";
import clsx from "clsx";

const NEXT_BUTTON_STYLE =
  "bg-primary text-white dark:text-[#120e24] shadow-[0_10px_30px_rgba(157,49,189,0.3)] dark:shadow-[0_0_40px_rgba(231,156,255,0.35)]";

export default function OnboardingBottomBar({
  onBackClick,
  backHref,
  nextHref,
  nextText,
  formId,
  isDisabled = false,
  isLoading = false,
  isSubmit = false,
  isFullWidth = false,
  isCentered = false,
  nextSubText,
  onNextClick,
  isCompact = false,
  bottomOffsetClass = "bottom-8",
}: OnboardingBottomBarProps) {
  const nextButtonStyles = clsx(
    "hover:opacity-90 transition font-bold ",
    NEXT_BUTTON_STYLE,
    nextText
      ? isCompact
        ? "h-12 rounded-full"
        : "h-14 rounded-full"
      : "h-16 w-16 min-w-0 rounded-full flex items-center justify-center",
    isFullWidth && "w-full",
    nextText &&
      (isFullWidth || isCentered ? (isCompact ? "px-6" : "px-8") : "px-6"),
  );

  const renderNextButton = () => {
    if (isSubmit || onNextClick) {
      return (
        <Button
          className={nextButtonStyles}
          form={formId}
          isDisabled={isDisabled}
          isLoading={isLoading}
          type={isSubmit ? "submit" : "button"}
          onClick={onNextClick}
        >
          {!isLoading &&
            (nextText ? (
              <div className="flex items-center gap-3">
                <span
                  className={clsx(
                    "font-bold uppercase tracking-[0.22em]",
                    isCompact ? "text-[11px]" : "text-xs",
                  )}
                >
                  {nextText}
                </span>
                <span
                  className={clsx(
                    "leading-none",
                    isCompact ? "text-lg" : "text-xl",
                  )}
                >
                  →
                </span>
              </div>
            ) : (
              <span className="text-3xl font-medium">→</span>
            ))}
        </Button>
      );
    }

    return (
      <Button
        as="a"
        className={nextButtonStyles}
        form={formId}
        href={nextHref}
        isDisabled={isDisabled}
        isLoading={isLoading}
      >
        {!isLoading &&
          (nextText ? (
            <div className="flex items-center gap-4">
              <span
                className={clsx(
                  "font-bold uppercase tracking-[0.22em]",
                  isCompact ? "text-[11px]" : "text-xs",
                )}
              >
                {nextText}
              </span>
              <span
                className={clsx(
                  "leading-none",
                  isCompact ? "text-2xl" : "text-3xl",
                )}
              >
                →
              </span>
            </div>
          ) : (
            <span className="text-3xl font-medium">→</span>
          ))}
      </Button>
    );
  };

  // Centered single CTA layout (Welcome, Profile, etc. when back button is hidden and isCentered is true)
  if (isCentered && !backHref) {
    return (
      <div
        className={clsx(
          "fixed left-0 right-0 z-20 pointer-events-none flex flex-col items-center justify-center",
          bottomOffsetClass,
        )}
      >
        <div className="pointer-events-auto flex flex-col items-center">
          {renderNextButton()}
          {nextSubText && (
            <p className="mt-3 text-center text-[10px] md:text-base text-slate-400 dark:text-[#b9b2ce] ">
              {nextSubText}
            </p>
          )}
        </div>
      </div>
    );
  }

  // Full-width layout (Finish Page)
  if (isFullWidth && !backHref) {
    return (
      <div
        className={clsx(
          "fixed left-0 right-0 z-20 pointer-events-none",
          bottomOffsetClass,
        )}
      >
        <div className="mx-auto flex w-full max-w-md md:max-w-4xl flex-col items-center justify-between px-6 [&>*]:pointer-events-auto">
          {renderNextButton()}
          {nextSubText && (
            <p className="text-center text-[10px] md:text-base leading-7 text-slate-400 dark:text-[#9d93ab]">
              {nextSubText}
            </p>
          )}
        </div>
      </div>
    );
  }

  // Standard Left Back / Right Next layout
  return (
    <div
      className={clsx(
        "fixed left-0 right-0 z-20 pointer-events-none",
        bottomOffsetClass,
      )}
    >
      <div className="mx-auto flex w-full max-w-md md:max-w-4xl items-center justify-between px-6 [&>*]:pointer-events-auto">
        {onBackClick ? (
          <button
            className="
      flex h-16 w-16 items-center justify-center
      rounded-full border-2 border-[#9d31bd] dark:border-[#e79cff]
      text-[#9d31bd] dark:text-[#e79cff]
      transition hover:bg-[#9d31bd]/5 dark:hover:bg-[#e79cff]/10
    "
            type="button"
            onClick={onBackClick}
          >
            <LuArrowLeft className="h-7 w-7" />
          </button>
        ) : backHref ? (
          <a
            className="
    flex h-16 w-16 items-center justify-center
    rounded-full
    border-2 border-slate-300 dark:border-white/15
    bg-white dark:bg-[#111116]
    text-slate-600 dark:text-slate-400
    shadow-sm dark:shadow-black/20
    transition
    hover:border-[#9d31bd]/40 dark:hover:border-[#e79cff]/30
    hover:bg-slate-50 dark:hover:bg-white/[0.05]
    hover:text-[#9d31bd] dark:hover:text-[#e79cff]
  "
            href={backHref}
          >
            <LuArrowLeft className="h-7 w-7" />
          </a>
        ) : (
          <div className="h-16 w-16" />
        )}

        {renderNextButton()}
      </div>
    </div>
  );
}
