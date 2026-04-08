import { title } from "@/components/heroui/primitives";
import JobCardSkeleton from "@/components/skeleton-loaders/JobCardSkeleton";

export default function SavedJobsLoading() {
  const skeletons = Array.from({ length: 4 });

  return (
    <div className="mx-auto max-w-4xl space-y-6">
      <h1 className={title()}>Saved Jobs</h1>
      <p className="text-default-500 text-sm px-2 md:pt-3 md:text-base">
        Jobs you&apos;ve bookmarked for later.
      </p>

      <div className="grid gap-4 mt-4 md:mt-10">
        <div className="flex flex-col gap-4">
          {skeletons.map((_, index) => (
            <div key={index} className="w-full">
              <JobCardSkeleton />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
