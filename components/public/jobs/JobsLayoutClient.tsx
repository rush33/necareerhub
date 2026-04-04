"use client";

import { useState } from "react";
import { Button } from "@heroui/button";
import { AdjustmentsHorizontalIcon } from "@heroicons/react/24/outline";

import MobileFiltersDrawer from "@/components/heroui/MobileFiltersDrawer";

import JobsFilters from "../filters/JobsFilters";

import JobsSearchbar from "./JobsSearchbar";

export default function JobsLayoutClient({
  children,
  isSearchVisible = true,
  isStateVisible = true,
  isQualificationVisible = true,
}: {
  children: React.ReactNode;
  isSearchVisible?: boolean;
  isStateVisible?: boolean;
  isQualificationVisible?: boolean;
}) {
  const [isDrawerOpen, setIsDrawerOpen] = useState(false);

  return (
    <section className="w-full pb-16" id="alljobs">
      {isSearchVisible && <JobsSearchbar />}

      <div className="max-w-7xl mx-auto px-0.5 sm:px-6 lg:px-8">
        {/* Filter Toggle for Mobile */}
        <div className="lg:hidden mt-6 mb-4">
          <Button
            className="bg-content1 border border-default-100"
            radius="lg"
            startContent={<AdjustmentsHorizontalIcon className="w-5 h-5" />}
            variant="bordered"
            onPress={() => setIsDrawerOpen(true)}
          >
            Job Filters
          </Button>
        </div>
        {/* Mobile Drawer */}
        <MobileFiltersDrawer
          isDrawerOpen={isDrawerOpen}
          isStateVisible={isStateVisible}
          setIsDrawerOpen={setIsDrawerOpen}
          isQualificationVisible={isQualificationVisible}
        />

        <div className="md:mt-10 grid grid-cols-1 lg:grid-cols-4 gap-8">
          <aside className="hidden lg:block lg:col-span-1">
            <JobsFilters
              isStateVisible={isStateVisible}
              isQualificationVisible={isQualificationVisible}
            />
          </aside>

          {/* Server-rendered jobs go here */}
          {children}
        </div>
      </div>
    </section>
  );
}
