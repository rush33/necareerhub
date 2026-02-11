"use client";

import Link from "next/link";
import { Button } from "@heroui/button";
import {
  ArrowLeftIcon,
  ArrowTopRightOnSquareIcon,
  BookmarkIcon,
} from "@heroicons/react/24/outline";
import { Card } from "@heroui/card";

import JobHeader from "@/components/public/jobs/JobHeader";
import { JobDetailsProps } from "@/types/job";

import JobDescription from "./JobDescription";

const JobDetails = ({ job }: JobDetailsProps) => {
  return (
    <>
      <div className="hidden md:flex">
        <Button
          className="mb-4"
          startContent={<ArrowLeftIcon className="h-4 w-4" />}
          variant="light"
          onPress={() => window.history.back()}
        >
          Back
        </Button>
      </div>
      <div className="max-w-7xl mx-auto pb-24 grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* MAIN CONTENT */}
        <div className="lg:col-span-2 space-y-6">
          <JobHeader
            applicationFee={job.applicationFee}
            category={job.category}
            createdAt={job.createdAt}
            departmentLogo={job.departmentLogo}
            departmentName={job.departmentName}
            lastDate={job.lastDate}
            overview={job.overview}
            title={job.title}
          />

          <JobDescription content={job.description} />
        </div>

        {/* ACTION SIDEBAR */}
        <aside className="hidden lg:block sticky top-24 h-fit">
          <Card className="border border-default-200 rounded-xl p-6 bg-content1 space-y-4">
            <h3 className="text-lg font-semibold lg">Important Links</h3>
            {/* <Button color="primary" size="lg" fullWidth>
            Apply Now
          </Button> */}
            <div className="flex flex-wrap gap-3">
              <Button
                as={Link}
                endContent={<ArrowTopRightOnSquareIcon className="h-4 w-4" />}
                href={job.advertisementUrl[0]?.url}
                target="_blank"
                variant="bordered"
              >
                {job.advertisementUrl[0]?.label ?? "View Advertisement"}
              </Button>
              <Button
                as={Link}
                color="primary"
                endContent={<ArrowTopRightOnSquareIcon className="h-4 w-4" />}
                href={job.applyUrl}
                target="_blank"
              >
                Apply Online
              </Button>
            </div>

            <Button
              fullWidth
              className="text-sm"
              size="lg"
              startContent={<BookmarkIcon className="h-4 w-4" />}
              variant="light"
            >
              Save Job
            </Button>
          </Card>
        </aside>

        {/* MOBILE STICKY ACTION BAR */}
        <div className="fixed bottom-0 left-0 right-0 z-50 lg:hidden">
          <div className="border-t border-default-200 bg-content1 px-3 py-2">
            <div className="flex items-center gap-2">
              <Button isIconOnly aria-label="Save Job" variant="light">
                <BookmarkIcon className="h-4 w-4" />
              </Button>
              <Button
                as={Link}
                className="flex-1"
                endContent={<ArrowTopRightOnSquareIcon className="h-3 w-3" />}
                href={job.advertisementUrl[0]?.url}
                target="_blank"
                variant="bordered"
              >
                {job.advertisementUrl[0]?.label ?? "View Advertisement"}
              </Button>

              <Button
                as={Link}
                className="flex-1"
                color="primary"
                endContent={<ArrowTopRightOnSquareIcon className="h-3 w-3" />}
                href={job.applyUrl}
                target="_blank"
              >
                Apply
              </Button>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default JobDetails;
