"use client";

import { Input } from "@heroui/input";
import { useState, useEffect } from "react";
import { LuBriefcase } from "react-icons/lu";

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

  // Sync state if values dynamically change (e.g. from AI helper)
  useEffect(() => {
    if (values?.department_id) {
      setSelectedDepartment(values.department_id);
    }
  }, [values]);

  return (
    <div className="rounded-2xl border border-divider bg-background p-6 space-y-4 mb-6">
      <h2 className="text-xl font-semibold flex items-center gap-2">
        <LuBriefcase className="text-purple-500" size={24} />
        Job Details
      </h2>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {/* Title */}
        <div>
          <Input
            isRequired
            defaultValue={values?.title ?? undefined}
            label="Job Title"
            name="title"
            placeholder="Assam Police Recruitment 2026 – Constable, SI, Driver & Grade IV Posts"
            variant="faded"
          />
          {fieldErrors?.title && (
            <p className="text-danger text-xs mt-1">{fieldErrors.title[0]}</p>
          )}
        </div>

        {/* Department */}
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

        {/* Overview */}
        <div>
          <Input
            isRequired
            defaultValue={values?.overview ?? undefined}
            label="Overview"
            name="overview"
            variant="faded"
          />
          {fieldErrors?.overview && (
            <p className="text-danger text-xs mt-1">
              {fieldErrors.overview[0]}
            </p>
          )}
        </div>

        {/* Fee */}
        <div>
          <Input
            isRequired
            defaultValue={
              values?.application_fee != null
                ? String(values.application_fee)
                : undefined
            }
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

        {/* Last Date */}
        <div>
          <Input
            isRequired
            defaultValue={values?.last_date ?? undefined}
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

        {/* Keywords */}
        <div>
          <Input
            isRequired
            defaultValue={
              values?.keywords ? values.keywords.join(",") : undefined
            }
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

        {/* Source */}
        <div>
          <Input
            isRequired
            defaultValue={values?.source_website ?? undefined}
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

        {/* Salary Limits */}
        <div className="flex gap-4">
          <div className="flex-1">
            <Input
              defaultValue={
                values?.salary_min != null
                  ? String(values.salary_min)
                  : undefined
              }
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
          </div>
          <div className="flex-1">
            <Input
              defaultValue={
                values?.salary_max != null
                  ? String(values.salary_max)
                  : undefined
              }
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

        {/* Age Limits */}
        <div className="flex gap-4 col-span-1 md:col-span-2">
          <div className="flex-1">
            <Input
              defaultValue={
                values?.age_min != null ? String(values.age_min) : undefined
              }
              label="Min Age Limit"
              name="age_min"
              type="number"
              variant="faded"
            />
            {fieldErrors?.age_min && (
              <p className="text-danger text-xs mt-1">
                {fieldErrors.age_min[0]}
              </p>
            )}
          </div>
          <div className="flex-1">
            <Input
              defaultValue={
                values?.age_max_gen != null
                  ? String(values.age_max_gen)
                  : undefined
              }
              label="Max Age Limit (General)"
              name="age_max_gen"
              type="number"
              variant="faded"
            />
            {fieldErrors?.age_max_gen && (
              <p className="text-danger text-xs mt-1">
                {fieldErrors.age_max_gen[0]}
              </p>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
