"use client";
import { FunnelIcon } from "@heroicons/react/24/outline";
import { Button } from "@heroui/button";
import { Card, CardBody } from "@heroui/card";
import { Divider } from "@heroui/divider";
import React from "react";

const JobsFilters = () => {
  return (
    <>
      <div className="sticky top-24 space-y-6">
        <Card className="shadow-sm border border-default-200 bg-background">
          <CardBody className="p-5 space-y-6">
            {/* Header */}
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2 font-semibold">
                <FunnelIcon className="w-4 h-4" />
                Filters
              </div>
              {/* {activeFiltersCount > 0 && (
                <Button
                  isIconOnly
                  size="sm"
                  variant="light"
                  onPress={handleResetFilters}
                  startContent={<XMarkIcon className="w-4 h-4" />}
                >
                  Clear filters
                </Button>
              )} */}
            </div>

            <Divider />

            {/* State Filter - Dropdown */}
            <div>
              {/* <label className="text-small font-bold text-default-600 mb-2 block">
                State
              </label> */}
              {/* <Dropdown>
                <DropdownTrigger>
                  <Button variant="bordered" className="w-full justify-between">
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
              </Dropdown> */}
            </div>

            <Divider />

            {/* Job Category Filter - Checkboxes */}
            <div>
              {/* <CheckboxGroup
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
              </CheckboxGroup> */}
            </div>

            <Divider />

            {/* Qualification Filter - Checkboxes */}
            <div>
              {/* <CheckboxGroup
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
              </CheckboxGroup> */}
            </div>

            <Divider />

            <div className="pt-2 flex gap-2">
              <Button fullWidth color="primary" variant="ghost">
                Apply Filters
              </Button>
              {/* {activeFiltersCount > 0 && (
                <Button
                  fullWidth
                  variant="bordered"
                  onClick={handleResetFilters}
                >
                  Reset
                </Button>
              )} */}
            </div>
          </CardBody>
        </Card>
      </div>
    </>
  );
};

export default JobsFilters;
