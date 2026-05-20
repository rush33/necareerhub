"use client";

import type { ReelWithJob } from "@/types/job";

import { useEffect, useState } from "react";

import { queryJobsFromReels } from "@/lib/jobs/queryJobs";
import { createClient } from "@/lib/supabase/client";
import { DbReelJobRow } from "@/types/db";

import JobList from "./JobList";

interface ReelsJobsClientProps {
  baseUrl: string;
}

export default function ReelsJobsClient({ baseUrl }: ReelsJobsClientProps) {
  const [reels, setReels] = useState<ReelWithJob[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    async function loadReels() {
      try {
        const supabase = createClient();
        const { data, error } =
          await queryJobsFromReels(supabase).overrideTypes<DbReelJobRow[]>();

        if (error) {
          throw new Error(error.message);
        }

        const mappedReels: ReelWithJob[] = (data || [])
          .map((row) => {
            const nestedJob = Array.isArray(row.jobs) ? row.jobs[0] : row.jobs;

            if (!nestedJob?.id || !nestedJob.slug || !nestedJob.title) {
              return null;
            }

            return {
              id: row.id,
              created_at: row.created_at,
              jobs: {
                id: nestedJob.id,
                title: nestedJob.title,
                slug: nestedJob.slug,
              },
            };
          })
          .filter((item): item is ReelWithJob => item !== null);

        setReels(mappedReels);
        setError(null);
      } catch {
        setError(
          "We could not load jobs right now. Please try again in a moment.",
        );
      } finally {
        setIsLoading(false);
      }
    }

    void loadReels();
  }, []);

  if (isLoading) {
    return (
      <section className="mt-8 grid gap-4 sm:gap-5">
        {Array.from({ length: 6 }).map((_, index) => (
          <div
            key={index}
            className="animate-pulse rounded-xl border border-default-200 bg-background/60 p-4 backdrop-blur-md sm:p-5"
          >
            <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
              <div className="h-6 w-full rounded-md bg-default-200 sm:w-2/3" />
              <div className="h-10 w-full rounded-xl bg-default-200 sm:w-28" />
            </div>
          </div>
        ))}
      </section>
    );
  }

  if (error) {
    return <p className="mt-3 text-sm text-danger-600 sm:text-base">{error}</p>;
  }

  return <JobList baseUrl={baseUrl} reels={reels} />;
}
