import { BookmarkIcon } from "@heroicons/react/24/outline";
import { Button } from "@heroui/button";
import React from "react";

const JobSaveButton = ({ isMobile = false }: { isMobile?: boolean }) => {
  if (isMobile) {
    return (
      <Button isIconOnly aria-label="Save Job" variant="bordered">
        <BookmarkIcon className="h-4 w-4" />
      </Button>
    );
  }

  return (
    <Button
      aria-label="Save Job"
      className="text-sm"
      startContent={<BookmarkIcon className="h-4 w-4" />}
      variant="bordered"
    >
      Save Job
    </Button>
  );
};

export default JobSaveButton;
