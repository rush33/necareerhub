"use client";

import React from "react";
import { Button } from "@heroui/button";
import JobHeader from "@/components/jobs/JobHeader";
import JobSection from "@/components/jobs/JobSection";
import { jobPoints } from "@/components/heroui/primitives";
import {
  ArrowLeftIcon,
  ArrowTopRightOnSquareIcon,
  BookmarkIcon,
} from "@heroicons/react/24/outline";
import { JobDetailsProps } from "@/types/job";
import Link from "next/link";

const JobDetails = ({ job }: JobDetailsProps) => {
  return (
    <>
      <div className="hidden md:flex">
        <Button
          variant="light"
          startContent={<ArrowLeftIcon className="h-4 w-4" />}
          className="mb-4"
          onPress={() => window.history.back()}
        >
          Back
        </Button>
      </div>
      <div className="max-w-7xl mx-auto pb-24 grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* MAIN CONTENT */}
        <div className="lg:col-span-2 space-y-6">
          <JobHeader
            title={job.title}
            category={job.category}
            createdAt={job.createdAt}
            departmentLogo={job.departmentLogo}
            departmentName={job.departmentName}
            lastDate={job.lastDate}
            overview={job.overview}
            minQualification={job.minQualification}
          />

          <JobSection>
            {job.description}
            <h3 className={jobPoints()}>No of posts</h3>
            379 posts 20 to 27 Years as on 01 Oct 2026 (Candidates born between
            01 Oct 1999 and 30 Sep 2006, both days inclusive).
            <h3 className={jobPoints()}>Age Limit</h3>
            <p>
              20 to 27 Years as on 01 Oct 2026 (Candidates born between 01 Oct
              1999 and 30 Sep 2006, both days inclusive).
            </p>
            <h3 className={jobPoints()}>Eligibility Criteria</h3>
            <ul className="list-disc pl-5 space-y-1">
              <li>Bachelor’s Degree in Civil Engineering</li>
              <li>Age Limit: Maximum 30 years</li>
              <li>Indian National</li>
            </ul>
            <h3 className={jobPoints()}>Selection Process</h3>
            <ul className="list-disc pl-5 space-y-1">
              <li>Written Examination</li>
              <li>Document Verification</li>
            </ul>
            <h3 className={jobPoints()}>Salary & Benefits</h3>
            <p className="font-medium">
              Pay Scale: ₹35,400 – ₹1,12,400 (Level 6)
            </p>
            <ul className="list-disc pl-5 space-y-1 mt-2">
              <li>DA, HRA</li>
              <li>Medical Benefits</li>
              <li>Pension Scheme</li>
            </ul>
          </JobSection>
        </div>

        {/* ACTION SIDEBAR */}
        <aside className="hidden lg:block sticky top-24 h-fit">
          <div className="border border-default-200 rounded-xl p-6 bg-content1 space-y-4">
            <h3 className="text-lg font-semibold lg">Important Links</h3>
            {/* <Button color="primary" size="lg" fullWidth>
            Apply Now
          </Button> */}
            <div className="flex flex-wrap gap-3">
              <Button
                as={Link}
                href={job.advertisementUrl}
                target="_blank"
                variant="bordered"
                endContent={<ArrowTopRightOnSquareIcon className="h-4 w-4" />}
              >
                View Advertisement
              </Button>
              <Button
                as={Link}
                href={job.applyUrl}
                target="_blank"
                color="primary"
                endContent={<ArrowTopRightOnSquareIcon className="h-4 w-4" />}
              >
                Apply Online
              </Button>
            </div>

            <Button
              variant="light"
              size="lg"
              fullWidth
              startContent={<BookmarkIcon className="h-4 w-4" />}
            >
              Save Job
            </Button>
          </div>
        </aside>

        {/* MOBILE STICKY ACTION BAR */}
        <div className="fixed bottom-0 left-0 right-0 z-50 lg:hidden">
          <div className="border-t border-default-200 bg-content1 px-3 py-2">
            <div className="flex items-center gap-2">
              <Button isIconOnly variant="light" aria-label="Save Job">
                <BookmarkIcon className="h-4 w-4" />
              </Button>
              <Button
                as={Link}
                href={job.advertisementUrl}
                target="_blank"
                variant="bordered"
                className="flex-1"
                endContent={<ArrowTopRightOnSquareIcon className="h-3 w-3" />}
              >
                View Advertisement
              </Button>

              <Button
                as={Link}
                href={job.applyUrl}
                target="_blank"
                color="primary"
                className="flex-1"
                endContent={<ArrowTopRightOnSquareIcon className="h-3 w-3" />}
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
