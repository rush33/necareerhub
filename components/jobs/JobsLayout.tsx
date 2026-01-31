"use client";

import JobsSearchbar from "../heroui/PrimarySearchbar";
import { useState } from "react";
import JobsListings from "./JobsListings";
import { JobListingProps } from "@/types/job";
import JobsFilters from "./JobsFilters";
import { Button } from "@heroui/button";
import { FunnelIcon } from "@heroicons/react/24/outline";

export default function JobsLayout({ jobs }: JobListingProps) {
  const [showMobileFilters, setShowMobileFilters] = useState(false);

  return (
    <section id="alljobs" className="w-full pb-16">
      <JobsSearchbar />
      <div className="max-w-7xl mx-auto px-0.5 sm:px-6 lg:px-8">
        <div className="mt-10 grid grid-cols-1 lg:grid-cols-4 gap-8">
          <aside
            className={`${
              showMobileFilters ? "block" : "hidden"
            } lg:block lg:col-span-1`}
          >
            <JobsFilters />
          </aside>

          {/* Filter Toggle for Mobile (Visible only on small screens) */}
          <div className="lg:hidden mb-4">
            <Button
              startContent={<FunnelIcon className="w-4 h-4" />}
              variant="bordered"
              fullWidth
              onPress={() => setShowMobileFilters(!showMobileFilters)}
            >
              {showMobileFilters ? "Hide Filters" : "Show Filters"}
            </Button>
          </div>

          <JobsListings jobs={jobs} />
        </div>
      </div>
    </section>
  );
}
