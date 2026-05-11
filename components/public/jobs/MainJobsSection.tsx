"use client";

import { Fragment } from "react";

import { JobCardProps } from "@/types/job";

import AlertsCTA from "./AlertsCTA";
import JobCard from "./JobCard";

export function MainJobsSection({
  jobs,
  hasExpiring = false,
  isGuest,
  isAuthLoading = false,
  stateName,
  qualificationLabel,
  sectionTitle,
}: {
  jobs: JobCardProps[];
  hasExpiring?: boolean;
  isGuest: boolean;
  isAuthLoading?: boolean;
  stateName: string;
  qualificationLabel?: string;
  sectionTitle?: string;
}) {
  const shouldRenderCtaAfterCard = (index: number, total: number) => {
    if (isAuthLoading) return false;
    if (!isGuest || total === 0) return false;
    if (total < 3) return index === total - 1;

    return index >= 2 && (index - 2) % 5 === 0;
  };

  const message = qualificationLabel
    ? `There are currently no active ${qualificationLabel} government job vacancies in ${stateName}. New notifications are released regularly, so check back soon or explore other qualifications.`
    : `There are currently no active government job vacancies in ${stateName}. New notifications are released regularly, so check back soon.`;

  return (
    <>
      {sectionTitle && (
        <div className="flex items-center gap-3">
          <span className="text-md md:text-lg font-semibold text-default-500">
            {sectionTitle}
          </span>
        </div>
      )}
      {hasExpiring && (
        <div className="flex items-center gap-3">
          <span className="text-md md:text-lg font-semibold text-default-500">
            Latest Jobs
          </span>
        </div>
      )}

      <div className="flex flex-col gap-4">
        {jobs.length > 0 ? (
          jobs.map((job, index) => (
            <Fragment key={job.id}>
              <div className="w-full">
                <JobCard {...job} isAuthLoading={isAuthLoading} />
              </div>
              {shouldRenderCtaAfterCard(index, jobs.length) && (
                <AlertsCTA
                  isGuest={isGuest}
                  qualification={qualificationLabel}
                  state={stateName}
                />
              )}
            </Fragment>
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
