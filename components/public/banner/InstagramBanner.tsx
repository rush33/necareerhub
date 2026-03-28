"use client";
import { useState, useEffect } from "react";

import { isInAppBrowser } from "@/utils/browser";

import { YellowBanner } from "./YellowBanner";

export default function InAppWarning() {
  const [showWarning, setShowWarning] = useState(false);

  useEffect(() => {
    if (isInAppBrowser()) setShowWarning(true);
  }, []);

  if (!showWarning) return null;

  return (
    <YellowBanner className="rounded-none border-x-0 border-t-0 z-[9999] text-center text-sm">
      <div className="absolute top-2 right-6">
        <svg
          className="w-7 h-7 text-amber-600"
          fill="none"
          stroke="currentColor"
          style={{ animation: "bounceUpRight 1s infinite" }}
          viewBox="0 0 24 24"
        >
          <path
            d="M7 17L17 7M17 7H8M17 7V16"
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth="2.5"
          />
        </svg>
      </div>
      <style>{`
        @keyframes bounceUpRight {
          0%, 100% { transform: translate(0, 0); }
          50% { transform: translate(3px, -5px); }
        }
      `}</style>
      <p className="font-semibold pr-8">For the best experience 👇</p>
      <p className="pr-8">
        Tap <strong>⋯</strong> (top right) →{" "}
        <strong>Open in external browser</strong>
      </p>
    </YellowBanner>
  );
}
