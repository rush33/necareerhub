"use client";

import { useEffect } from "react";

import { logError } from "@/lib/logger";

export default function Error({
  error,
  reset,
}: {
  error: Error;
  reset: () => void;
}) {
  useEffect(() => {
    void logError(error, {
      route: "/error",
      context: "root_error_page",
      type: "unexpected_error",
    });
  }, [error]);

  return (
    <div>
      <h2>Something went wrong!</h2>
      <button
        onClick={
          // Attempt to recover by trying to re-render the segment
          () => reset()
        }
      >
        Try again
      </button>
    </div>
  );
}
