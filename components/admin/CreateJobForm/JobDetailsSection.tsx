"use client";

import { Input } from "@heroui/input";
import { useState } from "react";

import SearchableSelect from "@/components/heroui/SearchableSelect";
import { JobDetailsSectionProps } from "@/types/addjob";

export default function JobDetailsSection({
  departmentOptions,
}: JobDetailsSectionProps) {
  const [selectedDepartment, setSelectedDepartment] = useState<string | null>(
    null,
  );

  return (
    <div className="rounded-2xl border border-divider bg-background p-6 space-y-4 mb-6">
      <h2 className="text-xl font-semibold">Job Details</h2>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <Input
          isRequired
          label="Job Title"
          name="title"
          placeholder="Assam Police Recruitment 2026 – Constable, SI, Driver & Grade IV Posts"
          variant="faded"
        />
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

        <Input
          isRequired
          label="Application Fee"
          name="application_fee"
          type="number"
          variant="faded"
        />
        <Input
          isRequired
          label="Last Date"
          name="last_date"
          type="date"
          variant="faded"
        />

        <Input isRequired label="Overview" name="overview" variant="faded" />
        <Input
          isRequired
          label="Keywords (separated by comma)"
          name="keywords"
          variant="faded"
        />
        <Input
          isRequired
          label="Source Website"
          name="source_website"
          variant="faded"
        />
        <Input isRequired label="Apply Link" name="apply_url" variant="faded" />
      </div>
    </div>
  );
}
