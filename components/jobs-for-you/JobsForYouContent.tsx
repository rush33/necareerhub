"use client";

import { useMemo } from "react";

import MatchedJobCard from "@/components/public/jobs/MatchedJobCard";
import JobsForYouEmptyState from "@/components/jobs-for-you/JobsForYouEmptyState";
import JobsForYouExplore from "@/components/jobs-for-you/JobsForYouExplore";
import JobsForYouHeader from "@/components/jobs-for-you/JobsForYouHeader";
import JobsForYouLoading from "@/components/jobs-for-you/JobsForYouLoading";
import { useJobsForYou } from "@/components/jobs-for-you/useJobsForYou";

export default function JobsForYouContent() {
  const { jobs, loading, error, userName } = useJobsForYou();

  const soonestDeadline = useMemo(() => {
    const upcomingDeadlines = jobs
      .map((job) => job.jobCardProps.lastDate)
      .filter(Boolean)
      .map((date) => new Date(date))
      .filter((date) => date.getTime() > Date.now())
      .sort((a, b) => a.getTime() - b.getTime());

    return upcomingDeadlines.length > 0
      ? upcomingDeadlines[0].toLocaleDateString("en-IN", {
          day: "numeric",
          month: "short",
        })
      : "No urgent deadline";
  }, [jobs]);

  if (loading) return <JobsForYouLoading />;

  if (error) {
    return (
      <div className="mx-auto max-w-4xl space-y-6 p-4">
        <div className="rounded-2xl border border-red-500/20 bg-red-500/10 p-6 text-red-600 dark:text-red-300">
          Failed to load your matched jobs. Please try again.
        </div>
      </div>
    );
  }

  if (jobs.length === 0) return <JobsForYouEmptyState userName={userName} />;

  return (
    <div className="mx-auto space-y-10 pb-16 md:px-8">
      <JobsForYouHeader
        soonestDeadline={soonestDeadline}
        totalMatches={jobs.length}
        userName={userName}
      />

      <section className="space-y-6">
        <div className="flex items-center justify-between px-1">
          <h2 className="text-[1.25rem] font-bold tracking-tight text-slate-900 dark:text-[#efeaff] md:text-[1.5rem]">
            Best Opportunities For You
          </h2>
        </div>

        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {jobs.map((job) => (
            <MatchedJobCard
              key={job.jobCardProps.id}
              job={job.jobCardProps}
              matchScore={job.score}
              salary={job.salary}
            />
          ))}
        </div>
      </section>

      <JobsForYouExplore />
    </div>
  );
}
