"use client";

import { Button } from "@heroui/button";

type FormFooterProps = {
  isPending: boolean;
};

export default function FormFooter({ isPending }: FormFooterProps) {
  return (
    <div className="sticky bottom-0 right-0 left-0 border-t border-divider bg-background">
      <div className="mx-auto max-w-7xl px-6 py-4 flex justify-end gap-3">
        <Button type="button" variant="light">
          Save Draft
        </Button>
        <Button type="button" variant="bordered">
          Preview
        </Button>
        <Button
          color="primary"
          isDisabled={isPending}
          isLoading={isPending}
          type="submit"
        >
          {isPending ? "Publishing..." : "Publish"}
        </Button>
      </div>
    </div>
  );
}
