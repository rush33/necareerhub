export const revalidate = 300;

import Link from "next/link";
import { button as buttonStyles } from "@heroui/theme";
import {
  ExclamationTriangleIcon,
  ArrowLeftIcon,
} from "@heroicons/react/24/outline";

import JobDetails from "@/components/public/jobs/JobDetails";
import { title } from "@/components/heroui/primitives";
import { fetchJobById } from "@/lib/jobs/jobs";
import { JobPageProps } from "@/types/job";

export default async function JobDetailPage({ params }: JobPageProps) {
  const { id } = await params;
  const job = await fetchJobById({ id });

  if (!job) {
    return (
      <div className="min-h-[60vh] flex flex-col items-center justify-center px-4 space-y-3 text-center">
        <ExclamationTriangleIcon className="h-16 w-16" />
        <h2 className={title({ size: "sm" })}>Job not found</h2>

        <p className=" text-gray-600">
          The job you’re looking for may have been expired or the link is
          incorrect.
        </p>

        <Link
          className={buttonStyles({
            color: "primary",
            radius: "full",
            variant: "solid",
          })}
          href="/"
        >
          <ArrowLeftIcon className="h-4 w-4" />
          Go back to home
        </Link>
      </div>
    );
  }

  return <JobDetails job={job} />;
}
