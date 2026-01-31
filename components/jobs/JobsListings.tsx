import { JobListingProps } from "@/types/job";
import { Button } from "@heroui/button";
import React from "react";
import JobCard from "./JobCard";

const JobsListings = ({ jobs }: JobListingProps) => {
  return (
    <main className="lg:col-span-3 space-y-4">
      {/* Job Grid/List */}
      <div className="flex flex-col gap-4">
        {jobs.length > 0 ? (
          jobs.map((job) => (
            <div key={job.id} className="w-full">
              <JobCard {...job} />
            </div>
          ))
        ) : (
          <div className="text-center py-8">
            <p className="text-default-500">
              No jobs match your selected filters.
            </p>
          </div>
        )}
      </div>

      {jobs.length > 0 && (
        <div className="flex justify-center mt-8">
          <Button variant="solid" color="primary">
            View All Jobs
          </Button>
        </div>
      )}
    </main>
  );
};

export default JobsListings;
