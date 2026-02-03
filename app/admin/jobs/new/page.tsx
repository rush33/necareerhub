"use client";

import { useState } from "react";
import { Button } from "@heroui/button";
import { Input } from "@heroui/input";
import { Chip } from "@heroui/chip";

import SearchableSelect from "@/components/heroui/SearchableSelect";
import { JOB_TEMPLATE } from "@/lib/constants/jobTemplate";
import TiptapEditor from "@/components/admin/TiptapEditor";

export default function CreateJobPage() {
  const [content, setContent] = useState(JOB_TEMPLATE);

  const departmentOptions = [
    { key: "ssc", label: "Staff Selection Commission" },
    { key: "apsc", label: "Assam Public Service Commission" },
    { key: "railway", label: "Indian Railways Recruitment Board" },
    { key: "police", label: "Assam Police" },
  ];

  return (
    <div className="space-y-10 pb-24">
      <div className="flex items-start justify-between">
        <div>
          <Button size="sm" variant="light">
            ← Back
          </Button>

          <div className="flex items-center gap-x-2">
            <h1 className="mt-2 text-3xl font-bold">Create Job</h1>
            <Chip color="warning" size="sm" variant="flat">
              Draft
            </Chip>
          </div>
        </div>
      </div>

      {/* Job Metadata */}
      <div className="rounded-2xl border border-divider bg-background p-6 space-y-4">
        <h2 className="text-xl font-semibold">Job Details</h2>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <Input isRequired label="Job Title" />
          <SearchableSelect
            isRequired
            helperLinkHref="/admin/departments/new"
            helperLinkText="Add a new department"
            helperText="Can’t find the department?"
            label="Department"
            options={departmentOptions}
            placeholder="Search department"
          />
          <Input isRequired label="State" />
          {/* <DropdownField
            options={STATE_OPTIONS}
            selectedLabel="Select State"
            selectedState=""
            onSelect={() => {}}
          /> */}
          <Input isRequired label="Post Type" />
          <Input isRequired label="Application Fee" type="number" />
          <Input isRequired label="Last Date" type="date" />
          <Input isRequired label="Minimum Qualification" />
          <Input label="Source Website" />
        </div>
      </div>

      {/* Content Sections */}
      <div className="rounded-2xl border border-divider bg-background p-6 space-y-4">
        <div className="flex justify-between items-center">
          <h2 className="text-xl font-semibold">Job Notification Details</h2>
          <button
            className="text-xs text-primary hover:underline"
            onClick={() => setContent(JOB_TEMPLATE)}
          >
            Reset
          </button>
        </div>

        <TiptapEditor
          content={content}
          placeholder="Start typing the job details..."
          onChange={setContent}
        />
      </div>

      {/* Sticky Footer */}
      <div className="border-t border-divider bg-background">
        <div className="mx-auto max-w-7xl px-6 py-4 flex justify-end gap-3">
          <Button variant="light">Save Draft</Button>
          <Button variant="bordered">Preview</Button>
          <Button color="primary">Publish</Button>
        </div>
      </div>
    </div>
  );
}
