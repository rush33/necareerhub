"use client";
import { useState, useEffect } from "react";

import { isInAppBrowser } from "@/utils/browser";

export default function InAppWarning() {
  const [showWarning, setShowWarning] = useState(false);

  useEffect(() => {
    if (isInAppBrowser()) {
      setShowWarning(true);
    }
  }, []);

  if (!showWarning) return null;

  return (
    <div className="w-full bg-amber-50 border-b border-amber-200 p-3 text-center text-sm text-amber-800 relative z-[9999]">
      <div className="absolute top-2 right-6">
        <svg
          className="w-7 h-7 text-amber-600"
          style={{ animation: "bounceUpRight 1s infinite" }}
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth="2.5"
            d="M7 17L17 7M17 7H8M17 7V16"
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
    </div>
  );
}
