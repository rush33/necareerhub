"use client";

import { ArrowTopRightOnSquareIcon } from "@heroicons/react/24/outline";
import { Button } from "@heroui/button";
import { Popover, PopoverTrigger, PopoverContent } from "@heroui/popover";

export const ApplyButton = ({
  applyUrl,
}: {
  applyUrl: { url: string; label?: string }[];
}) => {
  if (applyUrl.length === 0) return null;

  if (applyUrl.length === 1) {
    return (
      <Button
        as="a"
        className="w-full rounded-2xl font-semibold text-fuchsia-50"
        color="primary"
        endContent={<ArrowTopRightOnSquareIcon className="h-4 w-4" />}
        href={applyUrl[0].url}
        rel="noopener noreferrer"
        target="_blank"
      >
        {applyUrl[0].label ?? "Apply"}
      </Button>
    );
  }

  return (
    <Popover backdrop="blur" placement="bottom-start">
      <PopoverTrigger>
        <Button className="w-full rounded-2xl" color="primary">
          Apply
        </Button>
      </PopoverTrigger>
      <PopoverContent>
        <div className="flex flex-col gap-2 p-2 min-w-[200px]">
          {applyUrl.map((ad, idx) => (
            <Button
              key={idx}
              as="a"
              className="justify-start"
              color="primary"
              endContent={<ArrowTopRightOnSquareIcon className="h-4 w-4" />}
              href={ad.url}
              rel="noopener noreferrer"
              target="_blank"
              variant="flat"
            >
              {ad.label ?? `Link ${idx + 1}`}
            </Button>
          ))}
        </div>
      </PopoverContent>
    </Popover>
  );
};
