"use client";

import { Button } from "@heroui/button";

type FormFooterProps = {
  isPending: boolean;
  mode?: "create" | "edit";
};

export default function FormFooter({ isPending, mode = "create" }: FormFooterProps) {
  const isEdit = mode === "edit";

  return (
    <div className="sticky bottom-0 right-0 left-0 border-t border-divider bg-background">
      <div className="mx-auto max-w-7xl px-6 py-4 flex justify-end gap-3">
        {!isEdit && (
          <>
            <Button type="button" variant="light">
              Save Draft
            </Button>
            <Button type="button" variant="bordered">
              Preview
            </Button>
          </>
        )}
        {isEdit && (
          <Button as="a" href="/admin/jobs" variant="light">
            Cancel
          </Button>
        )}
        <Button
          color="primary"
          isDisabled={isPending}
          isLoading={isPending}
          type="submit"
        >
          {isPending
            ? isEdit
              ? "Saving..."
              : "Publishing..."
            : isEdit
              ? "Save Changes"
              : "Publish"}
        </Button>
      </div>
    </div>
  );
}
