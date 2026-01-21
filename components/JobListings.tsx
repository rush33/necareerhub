"use client";
import {
  Dropdown,
  DropdownTrigger,
  DropdownMenu,
  DropdownItem,
} from "@heroui/dropdown";
import { useState, useMemo } from "react";
import { Checkbox, CheckboxGroup } from "@heroui/checkbox";
import { Select, SelectItem } from "@heroui/select";
import { Button } from "@heroui/button";
import { Card, CardBody } from "@heroui/card";
import { Divider } from "@heroui/divider";
import { Chip } from "@heroui/chip";
import JobCard from "./JobCard";
import { JobListingProps } from "@/types/job";
import {
  FunnelIcon,
  MagnifyingGlassIcon,
  XMarkIcon,
} from "@heroicons/react/24/outline";
import { Input } from "@heroui/input";

const STATES = [
  "All India",
  "Assam",
  "Arunachal Pradesh",
  "Manipur",
  "Meghalaya",
  "Mizoram",
  "Nagaland",
  "Tripura",
  "Sikkim",
];

const JOB_CATEGORIES = [
  "Defence",
  "Railway",
  "Police & Paramilitary",
  "Banking & Finance",
  "Teaching & Education",
  "Engineering & Technical",
  "Healthcare",
  "Administration & Clerical",
  "PSU Jobs",
];

const QUALIFICATIONS = [
  "8th Pass",
  "10th Pass",
  "12th Pass",
  "ITI",
  "Diploma",
  "Graduate",
  "Postgraduate",
  "Any Qualification",
];

const JobListings = ({ jobs }: JobListingProps) => {
  const [selectedState, setSelectedState] = useState<string>("All India");
  const [selectedCategories, setSelectedCategories] = useState<Set<string>>(
    new Set(),
  );
  const [selectedQualifications, setSelectedQualifications] = useState<
    Set<string>
  >(new Set());
  const [showMobileFilters, setShowMobileFilters] = useState(false);

  // Filter jobs based on selected filters
  const filteredJobs = useMemo(() => {
    return jobs.filter((job) => {
      // State filter (if needed - depends on job data)
      // This would filter by state if that data is available in job

      // Category filter
      if (selectedCategories.size > 0) {
        if (!selectedCategories.has(job.category)) {
          return false;
        }
      }

      // Qualification filter (if needed - depends on job data)
      // This would filter by qualification if that data is available in job

      return true;
    });
  }, [jobs, selectedState, selectedCategories, selectedQualifications]);

  const handleStateChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    setSelectedState(e.target.value);
  };

  const handleCategoryChange = (values: string[]) => {
    setSelectedCategories(new Set(values));
  };

  const handleQualificationChange = (values: string[]) => {
    setSelectedQualifications(new Set(values));
  };

  const handleResetFilters = () => {
    setSelectedState("All India");
    setSelectedCategories(new Set());
    setSelectedQualifications(new Set());
  };

  const activeFiltersCount =
    (selectedState !== "All India" ? 1 : 0) +
    selectedCategories.size +
    selectedQualifications.size;

  if (jobs.length === 0) {
    return (
      <section className="py-12 text-center">
        <p className="text-gray-500 mt-2">No jobs available right now.</p>
      </section>
    );
  }

  return (
    <section id="alljobs" className="w-full pb-16">
      <div className="relative mx-auto w-full max-w-3xl mt-6 lg:mt-0 md:mt-0">
        <div
          className="
            absolute -inset-0.5 rounded-2xl blur-xl opacity-75
            bg-gradient-to-r 
            from-blue-400/40 via-violet-500/40 to-blue-400/40
            dark:from-blue-600/60 dark:via-violet-600/60 dark:to-blue-600/60
            transition-all duration-500
          "
        />
        <div
          className="
            absolute -inset-0.5 rounded-[30px] blur-xl opacity-30
            bg-gradient-to-r 
            from-blue-600 via-purple-600 to-blue-600
            animate-pulse
            "
        />

        <div
          className="
            relative flex items-center gap-2 rounded-2xl p-2
            bg-white dark:bg-neutral-900/90
            border border-white/20 dark:border-white/10
           backdrop-blur-md
          "
        >
          <Input
            aria-label="Search jobs"
            placeholder="Search for jobs (e.g. RRB NTPC, Assam Police)..."
            startContent={
              <MagnifyingGlassIcon className="h-6 w-6 text-gray-400 dark:text-gray-500" />
            }
            type="search"
            classNames={{
              base: "flex-1 h-full",
              mainWrapper: "h-full",
              inputWrapper: [
                "h-full",
                "bg-transparent",
                "dark:bg-transparent",
                "border-none",
                "shadow-none",
                "px-2",
                "data-[hover=true]:bg-transparent",
                "data-[focus=true]:bg-transparent",
              ].join(" "),
              input:
                "text-base md:text-lg text-gray-900 dark:text-white placeholder:text-gray-400",
            }}
          />

          <Button
            color="primary"
            size="lg"
            className="rounded-xl px-8 font-semibold shadow-lg shadow-blue-500/20"
          >
            Find Jobs
          </Button>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-0.5 sm:px-6 lg:px-8">
        {/* Page Header */}

        <div className="mt-10 grid grid-cols-1 lg:grid-cols-4 gap-8">
          {/* LEFT COLUMN: Filters Sidebar */}
          <aside
            className={`${
              showMobileFilters ? "block" : "hidden"
            } lg:block lg:col-span-1`}
          >
            <div className="sticky top-24 space-y-6">
              <Card className="shadow-sm border border-default-200 bg-background">
                <CardBody className="p-5 space-y-6">
                  {/* Header */}
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2 font-semibold">
                      <FunnelIcon className="w-4 h-4" />
                      Filters
                    </div>
                    {activeFiltersCount > 0 && (
                      <Button
                        isIconOnly
                        size="sm"
                        variant="light"
                        onPress={handleResetFilters}
                        startContent={<XMarkIcon className="w-4 h-4" />}
                      >
                        Clear filters
                      </Button>
                    )}
                  </div>

                  <Divider />

                  {/* State Filter - Dropdown */}
                  <div>
                    <label className="text-small font-bold text-default-600 mb-2 block">
                      State
                    </label>
                    <Dropdown>
                      <DropdownTrigger>
                        <Button
                          variant="bordered"
                          className="w-full justify-between"
                        >
                          {selectedState || "All India"}
                        </Button>
                      </DropdownTrigger>

                      <DropdownMenu
                        aria-label="Select state"
                        selectionMode="single"
                        selectedKeys={selectedState ? [selectedState] : []}
                        onSelectionChange={(keys) => {
                          const value = Array.from(keys)[0] as string;
                          setSelectedState(value);
                        }}
                      >
                        <DropdownItem key="All India">All India</DropdownItem>

                        <>
                          {STATES.map((state) => (
                            <DropdownItem key={state}>{state}</DropdownItem>
                          ))}
                        </>
                      </DropdownMenu>
                    </Dropdown>
                  </div>

                  <Divider />

                  {/* Job Category Filter - Checkboxes */}
                  <div>
                    <CheckboxGroup
                      label="Job Category"
                      value={Array.from(selectedCategories)}
                      onChange={handleCategoryChange}
                      color="primary"
                      classNames={{
                        label: "text-small font-bold text-default-600 mb-2",
                      }}
                    >
                      {JOB_CATEGORIES.map((category) => (
                        <Checkbox key={category} value={category}>
                          {category}
                        </Checkbox>
                      ))}
                    </CheckboxGroup>
                  </div>

                  <Divider />

                  {/* Qualification Filter - Checkboxes */}
                  <div>
                    <CheckboxGroup
                      label="Qualification"
                      value={Array.from(selectedQualifications)}
                      onChange={handleQualificationChange}
                      color="primary"
                      classNames={{
                        label: "text-small font-bold text-default-600 mb-2",
                      }}
                    >
                      {QUALIFICATIONS.map((qualification) => (
                        <Checkbox key={qualification} value={qualification}>
                          {qualification}
                        </Checkbox>
                      ))}
                    </CheckboxGroup>
                  </div>

                  <Divider />

                  <div className="pt-2 flex gap-2">
                    <Button fullWidth color="primary" variant="ghost">
                      Apply Filters
                    </Button>
                    {activeFiltersCount > 0 && (
                      <Button
                        fullWidth
                        variant="bordered"
                        onClick={handleResetFilters}
                      >
                        Reset
                      </Button>
                    )}
                  </div>
                </CardBody>
              </Card>
            </div>
          </aside>

          {/* RIGHT COLUMN: Job Cards */}
          <main className="lg:col-span-3 space-y-4">
            {/* Filter Toggle for Mobile (Visible only on small screens) */}
            <div className="lg:hidden mb-4">
              <Button
                startContent={<FunnelIcon className="w-4 h-4" />}
                variant="bordered"
                fullWidth
                onClick={() => setShowMobileFilters(!showMobileFilters)}
              >
                {showMobileFilters ? "Hide Filters" : "Show Filters"}
              </Button>
            </div>

            {/* Job Grid/List */}
            <div className="flex flex-col gap-4">
              {filteredJobs.length > 0 ? (
                filteredJobs.map((job) => (
                  <div key={job.id} className="w-full">
                    <JobCard {...job} />
                  </div>
                ))
              ) : (
                <div className="text-center py-8">
                  <p className="text-default-500">
                    No jobs match your selected filters.
                  </p>
                </div>
              )}
            </div>

            {/* Load More Button (Optional) */}
            {filteredJobs.length > 0 && (
              <div className="flex justify-center mt-8">
                <Button variant="light" color="primary">
                  Load more jobs...
                </Button>
              </div>
            )}
          </main>
        </div>
      </div>
    </section>
  );
};

export default JobListings;
