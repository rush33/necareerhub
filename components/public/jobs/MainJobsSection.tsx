import { JobCardProps } from "@/types/job";

import JobCard from "./JobCard";

export function MainJobsSection({
  jobs,
  hasExpiring,
}: {
  jobs: JobCardProps[];
  hasExpiring: boolean;
}) {
  return (
    <>
      {hasExpiring && (
        <div className="flex items-center gap-3">
          <span className="text-md md:text-lg font-semibold text-default-500">
            Latest Jobs
          </span>
        </div>
      )}

      <div className="flex flex-col gap-4">
        {jobs.length > 0 ? (
          jobs.map((job) => (
            <div key={job.id} className="w-full">
              <JobCard {...job} />
            </div>
          ))
        ) : (
          <div className="text-center py-12">
            <p className="text-default-400 text-sm">No jobs found.</p>
          </div>
        )}
      </div>
    </>
  );
}
