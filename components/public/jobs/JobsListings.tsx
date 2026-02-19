"use client";
import { Button } from "@heroui/button";
import { useState, useTransition } from "react";
import { useRouter, useSearchParams } from "next/navigation";

import { JobListingProps } from "@/types/job";
import { loadMoreJobs } from "@/app/(public)/actions";

import JobCard from "./JobCard";

const JobsListings = ({
  jobs: initialJobs,
  hasMore: initialHasMore,
  searchParams,
}: JobListingProps) => {
  const router = useRouter();
  const urlSearchParams = useSearchParams();
  const currentPage = parseInt(urlSearchParams.get("page") || "1");

  const [jobs, setJobs] = useState(initialJobs);
  const [hasMore, setHasMore] = useState(initialHasMore);
  const [isPending, startTransition] = useTransition();

  const handleLoadMore = () => {
    startTransition(async () => {
      const nextPage = currentPage + 1;

      const params = new URLSearchParams(urlSearchParams.toString());

      params.set("page", nextPage.toString());
      router.push(`?${params.toString()}`, { scroll: false });

      const result = await loadMoreJobs({
        ...searchParams,
        page: nextPage.toString(),
      });

      setJobs((prev) => [...prev, ...result.jobs]);
      setHasMore(result.hasMore);
    });
  };

  return (
    <main className="lg:col-span-3 space-y-4">
      {/* Job Grid/List */}
      <div className="flex flex-col gap-4">
        {jobs.length > 0 ? (
          jobs.map((job) => (
            <div key={job.id} className="w-full">
              <JobCard key={job.id} {...job} />
            </div>
          ))
        ) : (
          <div className="text-center py-8">
            <p className="text-default-500">No jobs found.</p>
          </div>
        )}
      </div>

      {hasMore && jobs.length > 0 && (
        <div className="flex justify-center mt-8">
          <Button
            color="secondary"
            disabled={isPending}
            isLoading={isPending}
            size="sm"
            variant="flat"
            onPress={handleLoadMore}
          >
            {isPending ? "Loading" : "View More Jobs"}
          </Button>
        </div>
      )}
    </main>
  );
};

export default JobsListings;
