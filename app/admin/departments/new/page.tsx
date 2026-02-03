"use client";

import { Button } from "@heroui/button";
import { Input } from "@heroui/input";
import { Divider } from "@heroui/divider";

export default function NewDepartmentPage() {
  return (
    <div className="flex flex-col items-center justify-start pt-12">
      {/* Header */}
      <div className="mb-8 max-w-xl text-center">
        <h1 className="text-3xl font-semibold">Create Department</h1>
        <p className="mt-2 text-sm text-default-500">
          Add a department to organize job listings. You can upload a logo or
          provide an image URL.
        </p>
      </div>

      {/* Form Card */}
      <div className="w-full max-w-xl space-y-6 rounded-2xl border border-divider bg-background px-6 py-6">
        {/* Department Name */}
        <Input
          isRequired
          label="Department Name"
          placeholder="e.g. Assam Public Service Commission"
          variant="bordered"
        />

        {/* Logo Upload */}
        <div className="space-y-2">
          <span className="text-sm font-medium mb-2">Department Logo</span>

          <div className="flex items-center gap-3">
            <Button variant="bordered">Upload Logo</Button>

            <span className="text-xs text-default-500">PNG, JPG</span>
          </div>
        </div>

        {/* Divider */}
        <Divider />

        {/* Logo URL */}
        <Input
          label="Or paste logo URL"
          placeholder="https://example.com/logo.png"
          variant="bordered"
        />
      </div>

      {/* Actions */}
      <div className="mt-6 flex w-full max-w-xl justify-end gap-3">
        <Button variant="light">Cancel</Button>
        <Button color="primary">Create Department</Button>
      </div>
    </div>
  );
}
