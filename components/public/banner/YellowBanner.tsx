"use client";

import { ReactNode } from "react";

interface YellowBannerProps {
  children: ReactNode;
  className?: string;
}

export function YellowBanner({ children, className = "" }: YellowBannerProps) {
  return (
    <div
      className={`
        w-full bg-amber-200 dark:bg-[#58470e] dark:text-yellow-300 border-b border-amber-200 dark:border-amber-400/30 p-3 text-left text-sm text-amber-800  relative
        rounded-xl ${className}
      `}
    >
      {children}
    </div>
  );
}
