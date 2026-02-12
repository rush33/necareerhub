"use client";

import { useState } from "react";
import { Button } from "@heroui/button";
import { AdjustmentsHorizontalIcon } from "@heroicons/react/24/outline";

import JobsFilters from "../filters/JobsFilters";

import JobsSearchbar from "./JobsSearchbar";

export default function JobsLayoutClient({
  children,
}: {
  children: React.ReactNode;
}) {
  const [showMobileFilters, setShowMobileFilters] = useState(false);

  return (
    <section className="w-full pb-16" id="alljobs">
      <JobsSearchbar />

      <div className="max-w-7xl mx-auto px-0.5 sm:px-6 lg:px-8">
        {/* Filter Toggle for Mobile */}
        <div className="lg:hidden mt-6 mb-4">
          <Button
            className="bg-content1 border border-default-100 "
            radius="lg"
            startContent={<AdjustmentsHorizontalIcon className="w-5 h-5" />}
            variant="bordered"
            onPress={() => setShowMobileFilters((v) => !v)}
          >
            {showMobileFilters ? "Hide Filters" : "Job Filters"}
          </Button>
        </div>

        <div className="md:mt-10 grid grid-cols-1 lg:grid-cols-4 gap-8">
          <aside
            className={`${
              showMobileFilters ? "block" : "hidden"
            } lg:block lg:col-span-1`}
          >
            <JobsFilters />
          </aside>

          {/* Server-rendered jobs go here */}
          {children}
        </div>
      </div>
    </section>
  );
}
