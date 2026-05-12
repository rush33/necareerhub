import { Metadata } from "next";

import { title } from "@/components/heroui/primitives";
import JobCard from "@/components/public/jobs/JobCard";
import { getSavedJobs } from "@/lib/jobs/saved-jobs";

export const metadata: Metadata = {
  title: "Saved Jobs",
  robots: {
    index: false,
    follow: false,
  },
};

export default async function SavedJobsPage() {
  const savedJobs = await getSavedJobs();

  if (!savedJobs.length) {
    return (
      <div className="mt-6 p-6 text-center text-muted-foreground">
        You haven’t saved any jobs yet.
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-4xl space-y-6">
      <h1 className={title()}>Saved Jobs</h1>
      <p className="text-default-500 text-sm px-2 md:pt-3 md:text-base">
        Jobs you&apos;ve bookmarked for later.
      </p>

      <div className="grid gap-4 mt-4 md:mt-10">
        <div className="flex flex-col gap-4">
          {savedJobs.length > 0 &&
            savedJobs.map((job) => (
              <div key={job.job.id} className="w-full">
                <JobCard key={job.job.id} {...job.job} />
              </div>
            ))}
        </div>
      </div>
    </div>
  );
}
