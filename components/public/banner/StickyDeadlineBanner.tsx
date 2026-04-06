"use client";
import { BellIcon, BookmarkIcon } from "@heroicons/react/24/outline";

import { YellowBanner } from "./YellowBanner";
import Link from "next/link";

interface StickyDeadlineBannerProps {
  lastDate: string | null;
  isLoggedIn: boolean;
}

export function StickyDeadlineBanner({
  lastDate,
  isLoggedIn,
}: StickyDeadlineBannerProps) {
  if (isLoggedIn || !lastDate) return null;

  const daysLeft = Math.ceil(
    (new Date(lastDate).getTime() - Date.now()) / (1000 * 60 * 60 * 24),
  );

  if (daysLeft < 0) return null;

  const isUrgent = daysLeft <= 7;

  return (
    <div className="sticky top-16 z-50">
      <div className="max-w-7xl mx-auto">
        <YellowBanner>
          <div className="flex items-center justify-between gap-3">
            <div className="flex items-center gap-2 min-w-0">
              {isUrgent ? (
                <BellIcon className="h-4 w-4 shrink-0" />
              ) : (
                <BookmarkIcon className="h-4 w-4 shrink-0" />
              )}
              <p className="text-sm">
                {isUrgent ? (
                  <>
                    <span className="font-semibold">
                      {daysLeft} day{daysLeft !== 1 ? "s" : ""} left
                    </span>
                    {" — don't lose track of this job"}
                  </>
                ) : (
                  <>
                    {"Last date "}
                    <span className="font-medium">
                      {new Date(lastDate).toLocaleDateString("en-IN", {
                        day: "numeric",
                        month: "short",
                      })}
                    </span>
                    {" — save it and get a free reminder"}
                  </>
                )}
              </p>
            </div>

            <Link
              className="shrink-0 text-xs font-semibold underline underline-offset-4 decoration-dotted hover:opacity-75 transition-opacity whitespace-nowrap"
              href="/login"
            >
              Save now →
            </Link>
          </div>
        </YellowBanner>
      </div>
    </div>
  );
}
