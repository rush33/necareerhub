"use client";

import { BellAlertIcon as NotSavedIcon } from "@heroicons/react/24/outline";
import { BellAlertIcon as SavedIcon } from "@heroicons/react/24/solid";
import { addToast } from "@heroui/toast";
import { motion } from "framer-motion";
import Link from "next/link";
import { useEffect, useState } from "react";

import { toggleSaveJob } from "@/lib/jobs/saveJob.client";

export function AnimatedBookmark({ saved }: { saved: boolean }) {
  return (
    <motion.div
      key={saved ? "saved" : "unsaved"}
      animate={{ scale: 1, rotate: 0, opacity: 1 }}
      className="flex items-center"
      initial={{ scale: 0.6, rotate: -90, opacity: 0 }}
      transition={{ type: "spring", stiffness: 500, damping: 22 }}
    >
      {saved ? (
        <SavedIcon className="h-4 w-4 text-yellow-400" />
      ) : (
        <NotSavedIcon className="h-4 w-4" />
      )}
    </motion.div>
  );
}

export function useJobSaveState({
  jobId,
  saved,
  isLoggedIn,
}: {
  jobId: string;
  saved: boolean;
  isLoggedIn: boolean;
}) {
  const [isSaved, setIsSaved] = useState(saved);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    setIsSaved(saved);
  }, [saved]);

  const toggleSave = async () => {
    if (!isLoggedIn) {
      addToast({
        title: "⏳ Closing soon — don't miss it",
        description: (
          <div className="flex items-center justify-between gap-3 mt-0.5">
            <p className="text-xs text-default-500 leading-snug">
              Save it + get a free reminder before last date
            </p>
            <Link
              className="shrink-0 text-xs font-semibold text-warning-600 hover:text-warning-500 underline underline-offset-4 decoration-dotted transition-colors duration-150 whitespace-nowrap"
              href="/login"
            >
              Save now →
            </Link>
          </div>
        ),
        variant: "flat",
        color: "warning",
        timeout: 9000,
      });

      return;
    }

    if (loading) return;

    const previous = isSaved;
    const optimistic = !previous;

    setIsSaved(optimistic);
    setLoading(true);

    try {
      const result = await toggleSaveJob(jobId, previous);

      setIsSaved(result);

      if (result) {
        addToast({
          title: "Job saved",
          description: "You will get a reminder before last date",
          color: "success",
          variant: "flat",
        });
      }
    } catch {
      setIsSaved(previous);

      addToast({
        title: "Couldn't update saved jobs",
        description: "Please try again",
        color: "danger",
        variant: "flat",
      });
    } finally {
      setLoading(false);
    }
  };

  return {
    isSaved,
    loading,
    toggleSave,
  };
}
