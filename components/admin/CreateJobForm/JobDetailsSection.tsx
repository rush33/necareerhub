/* eslint-disable @typescript-eslint/no-unused-vars */
"use client";

import { Input } from "@heroui/input";
import { useState } from "react";

import SearchableSelect from "@/components/heroui/SearchableSelect";
import { JobDetailsSectionProps } from "@/types/addjob";

export default function JobDetailsSection({
  departmentOptions,
  fieldErrors,
  values,
}: JobDetailsSectionProps) {
  const [selectedDepartment, setSelectedDepartment] = useState<string | null>(
    null,
  );

  return (
    <div className="rounded-2xl border border-divider bg-background p-6 space-y-4 mb-6">
      <h2 className="text-xl font-semibold">Job Details</h2>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div>
          <Input
            isRequired
            label="Job Title"
            name="title"
            placeholder="Assam Police Recruitment 2026 – Constable, SI, Driver & Grade IV Posts"
            variant="faded"
          />
          {fieldErrors?.title && (
            <p className="text-danger text-xs mt-1">{fieldErrors.title[0]}</p>
          )}
        </div>

        <div>
          <SearchableSelect
            isRequired
            helperLinkHref="/admin/departments/new"
            helperLinkText="Add a new department"
            helperText="Can't find the department?"
            label="Department"
            options={departmentOptions}
            placeholder="Search department"
            selectedKey={selectedDepartment}
            onSelectionChange={setSelectedDepartment}
          />
          <input
            name="department_id"
            type="hidden"
            value={selectedDepartment ?? ""}
          />
          {fieldErrors?.department_id && (
            <p className="text-danger text-xs mt-1">
              {fieldErrors.department_id[0]}
            </p>
          )}
        </div>

        <div>
          <Input isRequired label="Overview" name="overview" variant="faded" />
          {fieldErrors?.overview && (
            <p className="text-danger text-xs mt-1">
              {fieldErrors.overview[0]}
            </p>
          )}
        </div>

        <div>
          <Input
            isRequired
            label="Application Fee"
            name="application_fee"
            type="number"
            variant="faded"
          />
          {fieldErrors?.application_fee && (
            <p className="text-danger text-xs mt-1">
              {fieldErrors.application_fee[0]}
            </p>
          )}
        </div>

        <div>
          <Input
            isRequired
            label="Last Date"
            name="last_date"
            type="datetime-local"
            variant="faded"
          />
          {fieldErrors?.last_date && (
            <p className="text-danger text-xs mt-1">
              {fieldErrors.last_date[0]}
            </p>
          )}
        </div>

        <div>
          <Input
            isRequired
            label="Keywords (separated by comma)"
            name="keywords"
            variant="faded"
          />
          {fieldErrors?.keywords && (
            <p className="text-danger text-xs mt-1">
              {fieldErrors.keywords[0]}
            </p>
          )}
        </div>

        <div>
          <Input
            isRequired
            label="Source Website"
            name="source_website"
            variant="faded"
          />
          {fieldErrors?.source_website && (
            <p className="text-danger text-xs mt-1">
              {fieldErrors.source_website[0]}
            </p>
          )}
        </div>

        <div className="flex gap-4">
          <Input
            label="Min Salary (₹)"
            name="salary_min"
            type="number"
            variant="faded"
          />
          {fieldErrors?.salary_min && (
            <p className="text-danger text-xs mt-1">
              {fieldErrors.salary_min[0]}
            </p>
          )}
          <Input
            label="Max Salary (₹)"
            name="salary_max"
            type="number"
            variant="faded"
          />
          {fieldErrors?.salary_max && (
            <p className="text-danger text-xs mt-1">
              {fieldErrors.salary_max[0]}
            </p>
          )}
        </div>
      </div>
    </div>
  );
}
