"use client";

import { useState } from "react";
import { Button } from "@heroui/button";
import { FunnelIcon } from "@heroicons/react/24/outline";

import JobsSearchbar from "../heroui/JobsSearchbar";
import JobsFilters from "../filters/JobsFilters";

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
        <div className="mt-10 grid grid-cols-1 lg:grid-cols-4 gap-8">
          <aside
            className={`${
              showMobileFilters ? "block" : "hidden"
            } lg:block lg:col-span-1`}
          >
            <JobsFilters />
          </aside>

          {/* Filter Toggle for Mobile */}
          <div className="lg:hidden mb-4">
            <Button
              fullWidth
              startContent={<FunnelIcon className="w-4 h-4" />}
              variant="bordered"
              onPress={() => setShowMobileFilters((v) => !v)}
            >
              {showMobileFilters ? "Hide Filters" : "Show Filters"}
            </Button>
          </div>

          {/* Server-rendered jobs go here */}
          {children}
        </div>
      </div>
    </section>
  );
}
