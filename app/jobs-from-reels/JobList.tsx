"use client";

import type { ReelWithJob } from "@/types/job";

import ReelJobCard from "./ReelJobCard";

interface JobListProps {
  reels: ReelWithJob[];
  baseUrl: string;
}

export default function JobList({ reels, baseUrl }: JobListProps) {
  if (!reels.length) {
    return (
      <section className="mt-8 rounded-xl border border-default-200 bg-background/60 p-5 text-sm text-default-600 backdrop-blur-md sm:p-6 sm:text-base">
        No jobs are linked from reels yet. Please check back soon.
      </section>
    );
  }

  return (
    <section className="mt-8 grid gap-4 sm:gap-5">
      {reels.map((reel) => (
        <ReelJobCard key={reel.id} baseUrl={baseUrl} job={reel.jobs} />
      ))}
    </section>
  );
}
