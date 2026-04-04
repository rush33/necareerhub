"use client";

import { usePathname } from "next/navigation";

import { JobCardProps } from "@/types/job";
import { QUALIFICATIONS } from "@/lib/constants/qualifications";
import { getStateName } from "@/utils/helpers";

import JobCard from "./JobCard";

export function MainJobsSection({
  jobs,
  hasExpiring,
}: {
  jobs: JobCardProps[];
  hasExpiring: boolean;
}) {
  const pathname = usePathname();

  const segment = pathname.split("/")[1] || "";
  const qualificationSlug = pathname.split("/")[2] || null;

  const stateSlug = segment.replace("-govt-jobs", "");
  const stateName = getStateName(stateSlug) ?? "";

  const originalQual = qualificationSlug?.replace(/-/g, "_");
  const qualLabel = QUALIFICATIONS.find((q) => q.value === originalQual)?.label;

  const message = qualLabel
    ? `There are currently no active ${qualLabel} government job vacancies in ${stateName}. New notifications are released regularly, so check back soon or explore other qualifications.`
    : `There are currently no active government job vacancies in ${stateName}. New notifications are released regularly, so check back soon.`;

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
            <div key={job.id} className="w-full contents">
              <JobCard {...job} />
            </div>
          ))
        ) : (
          <div className="flex flex-col items-center justify-center text-center py-12 w-full">
            <p className="text-default-500 text-sm max-w-md">{message}</p>
          </div>
        )}
      </div>
    </>
  );
}
