import { JobCardProps } from "@/types/job";
import { EXPIRING_DAYS } from "@/lib/constants/constants";

import JobCard from "./JobCard";

export function ExpiringJobsSection({
  jobs,
  isAuthLoading = false,
}: {
  jobs: JobCardProps[];
  isAuthLoading?: boolean;
}) {
  return (
    <section className="space-y-3">
      <div className="flex items-center gap-3">
        <div className="flex items-center gap-1.5 shrink-0">
          <span className="block w-2 h-2 rounded-full bg-danger-400 animate-pulse" />
          <span className="text-md md:text-lg font-semibold text-red-700 dark:text-red-300">
            Closing in {EXPIRING_DAYS} days
          </span>
        </div>
      </div>

      <div className="flex flex-col gap-3">
        {jobs.map((job) => (
          <div key={job.id} className="w-full">
            <JobCard {...job} isAuthLoading={isAuthLoading} />
          </div>
        ))}
      </div>
    </section>
  );
}
