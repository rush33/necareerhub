"use client";

import { Suspense, useState } from "react";
import { Button } from "@heroui/button";
import { ChevronRightIcon } from "@heroicons/react/24/outline";

import MobileFiltersDrawer from "@/components/heroui/MobileFiltersDrawer";
import JobsSearchbarSkeleton from "@/components/skeleton-loaders/JobSearchbarSkeleton";

import JobsFilters from "../filters/JobsFilters";
import QuickStatePills from "../filters/QuickStatePills";

import JobsSearchbar from "./JobsSearchbar";
import QuickStatePillsLoading from "./loading/QuickStatePillsLoading";
import JobsFiltersLoading from "./loading/JobsFiltersLoading";
import BackToFeedCard from "./BackToFeedCard";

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
      {isSearchVisible && (
        <Suspense fallback={<JobsSearchbarSkeleton />}>
          <JobsSearchbar />
        </Suspense>
      )}

      <div className="max-w-7xl mx-auto px-0.5 sm:px-6 lg:px-8">
        {/* Filter row for Mobile */}
        <div className="lg:hidden mt-2 mb-3 flex items-center gap-3">
          <Button
            className="bg-content1 border border-default-100 shrink-0"
            radius="lg"
            variant="bordered"
            onPress={() => setIsDrawerOpen(true)}
          >
            Job Filters
            <ChevronRightIcon className="w-3 h-3" />
          </Button>
          {isStateVisible && (
            <Suspense fallback={<QuickStatePillsLoading />}>
              <QuickStatePills className="flex-1" />
            </Suspense>
          )}
        </div>

        {/* Mobile Drawer */}
        <Suspense fallback={null}>
          <MobileFiltersDrawer
            isDrawerOpen={isDrawerOpen}
            isQualificationVisible={isQualificationVisible}
            isStateVisible={isStateVisible}
            setIsDrawerOpen={setIsDrawerOpen}
          />
        </Suspense>

        <div className="md:mt-10 grid grid-cols-1 lg:grid-cols-4 gap-8">
          <aside className="hidden lg:block lg:col-span-1">
            <Suspense
              fallback={
                <JobsFiltersLoading
                  isQualificationVisible={isQualificationVisible}
                  isStateVisible={isStateVisible}
                />
              }
            >
              <JobsFilters
                isQualificationVisible={isQualificationVisible}
                isStateVisible={isStateVisible}
              />
            </Suspense>
          </aside>

          <div className="lg:col-span-3 space-y-6">
            {isStateVisible && (
              <div className="hidden lg:block">
                <Suspense fallback={<QuickStatePillsLoading />}>
                  <QuickStatePills />
                </Suspense>
              </div>
            )}
            <BackToFeedCard />
            {/* Server-rendered jobs go here */}
            {children}
          </div>
        </div>
      </div>
    </section>
  );
}
