"use client";

import { Button } from "@heroui/button";
import { Input } from "@heroui/input";
import { useRef, useActionState } from "react";

import { SubmitButton } from "@/components/admin/CreateJobForm/SubmitButton";

import { createDepartment } from "./actions";

export default function NewDepartmentPage() {
  const fileRef = useRef<HTMLInputElement>(null);
  const [state, formAction] = useActionState<any, FormData>(
    createDepartment,
    null,
  );

  return (
    <div className="flex flex-col items-center justify-start pt-12">
      <div className="mb-8 max-w-xl text-center">
        <h1 className="text-3xl font-semibold">Create Department</h1>
        <p className="mt-2 text-sm text-default-500">
          Add a department to organize job listings. Upload a logo image.
        </p>
      </div>

      {state && !state.success && state.message && (
        <div className="w-full max-w-xl rounded-lg p-4 mb-6 border bg-danger-50 border-danger-200 text-danger-800">
          <p className="font-semibold">❌ Error</p>
          <p className="text-sm mt-1">{state.message}</p>
        </div>
      )}

      <form
        action={formAction}
        className="w-full max-w-xl space-y-6 rounded-2xl border border-divider bg-background px-6 py-6"
      >
        <Input
          isRequired
          label="Department Name (with abbreviation)"
          name="name"
          placeholder="e.g. Assam Public Service Commission"
          variant="bordered"
        />

        <div className="space-y-2">
          <span className="text-sm font-medium">Department Logo</span>

          <div className="flex items-center gap-2">
            <input
              ref={fileRef}
              required
              accept="image/png,image/jpeg,image/webp"
              className="hidden"
              name="logo"
              type="file"
            />

            <Button
              type="button"
              variant="bordered"
              onPress={() => fileRef.current?.click()}
            >
              Choose file
            </Button>

            <span className="text-xs text-default-500">
              PNG, JPG, WEBP suppoted.
            </span>
          </div>
        </div>

        <div className="flex justify-end gap-3 pt-4">
          <Button as="a" href="/admin/departments" variant="light">
            Cancel
          </Button>

          <SubmitButton label="Create Department" />
        </div>
      </form>
    </div>
  );
}
