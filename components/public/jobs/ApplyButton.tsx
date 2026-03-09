import { ArrowTopRightOnSquareIcon } from "@heroicons/react/24/outline";
import { Button } from "@heroui/button";
import { Popover, PopoverTrigger, PopoverContent } from "@heroui/popover";
import Link from "next/link";

export const ApplyButton = ({
  applyUrl,
}: {
  applyUrl: { url: string; label?: string }[];
}) => {
  if (applyUrl.length === 0) return null;

  if (applyUrl.length === 1) {
    return (
      <Button
        as={Link}
        color="primary"
        endContent={<ArrowTopRightOnSquareIcon className="h-4 w-4" />}
        href={applyUrl[0].url}
        target="_blank"
      >
        {applyUrl[0].label ?? " Apply Online"}
      </Button>
    );
  }

  return (
    <Popover backdrop="blur" placement="bottom-start">
      <PopoverTrigger>
        <Button className="w-full" color="primary" target="_blank">
          Apply Online
        </Button>
      </PopoverTrigger>
      <PopoverContent>
        <div className="flex flex-col gap-2 p-2 min-w-[200px]">
          {applyUrl.map((ad, idx) => (
            <Button
              key={idx}
              as={Link}
              className="justify-start"
              color="primary"
              endContent={<ArrowTopRightOnSquareIcon className="h-4 w-4" />}
              href={ad.url}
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
