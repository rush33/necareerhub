"use client";

import { Button } from "@heroui/button";
import { LuArrowLeft } from "react-icons/lu";
import clsx from "clsx";

interface OnboardingBottomBarProps {
  onBackClick?: () => void;
  backHref?: string;
  nextHref?: string;
  nextText?: string; // e.g. "Continue", "Finish", "See My Jobs", "Build My Profile"
  isDisabled?: boolean;
  isLoading?: boolean;
  isSubmit?: boolean; // if true, renders type="submit"
  isFullWidth?: boolean; // if true, next button spans full width (like finish screen)
  isCentered?: boolean; // if true, next button is centered (like profile and welcome screen)
  nextSubText?: string; // optional subtext below centered button (e.g. "Takes 2 minutes.")
  onNextClick?: (e: React.MouseEvent<any>) => void;
  isCompact?: boolean;
  bottomOffsetClass?: string;
}

const NEXT_BUTTON_STYLE =
  "bg-primary text-white dark:text-[#120e24] shadow-[0_10px_30px_rgba(157,49,189,0.3)] dark:shadow-[0_0_40px_rgba(231,156,255,0.35)]";

export default function OnboardingBottomBar({
  onBackClick,
  backHref,
  nextHref,
  nextText,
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
    "hover:opacity-90 transition font-bold",
    NEXT_BUTTON_STYLE,
    nextText
      ? isCompact
        ? "h-14 rounded-full"
        : "h-16 rounded-full"
      : "h-16 w-16 min-w-0 rounded-full flex items-center justify-center",
    isFullWidth && "w-full",
    nextText &&
      (isFullWidth || isCentered ? (isCompact ? "px-8" : "px-10") : "px-8"),
  );

  const renderNextButton = () => {
    if (isSubmit || onNextClick) {
      return (
        <Button
          className={nextButtonStyles}
          isDisabled={isDisabled}
          isLoading={isLoading}
          type={isSubmit ? "submit" : "button"}
          onClick={onNextClick}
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
    }

    return (
      <Button
        as="a"
        className={nextButtonStyles}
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
            <p className="mt-3 text-center text-xs text-slate-400 dark:text-[#b9b2ce]">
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
            <p className="mt-4 text-center text-xs leading-7 text-slate-400 dark:text-[#9d93ab]">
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
      rounded-full border-2 border-[#9d31bd] dark:border-[#e79cff]
      text-[#9d31bd] dark:text-[#e79cff]
      transition hover:bg-[#9d31bd]/5 dark:hover:bg-[#e79cff]/10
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
