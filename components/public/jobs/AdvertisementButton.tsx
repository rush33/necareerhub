import { DocumentTextIcon } from "@heroicons/react/24/outline";
import { Button } from "@heroui/button";
import { Popover, PopoverTrigger, PopoverContent } from "@heroui/popover";

export const AdvertisementButton = ({
  advertisementUrl,
  variant = "bordered",
}: {
  advertisementUrl: { url: string; label?: string }[];
  variant?: "bordered" | "solid" | "light" | "faded";
}) => {
  if (advertisementUrl.length === 0) return null;

  if (advertisementUrl.length === 1) {
    return (
      <Button
        as="a"
        className="w-full rounded-2xl border border-slate-300 font-semibold dark:border-white/20"
        endContent={<DocumentTextIcon className="h-4 w-4" />}
        href={advertisementUrl[0].url}
        target="_blank"
        variant={variant}
      >
        {advertisementUrl[0].label ?? "Notice"}
      </Button>
    );
  }

  return (
    <Popover backdrop="opaque" placement="bottom-start">
      <PopoverTrigger>
        <Button className="w-full rounded-2xl border border-slate-300 dark:border-white/20" variant={variant}>
          Notice ({advertisementUrl.length})
        </Button>
      </PopoverTrigger>
      <PopoverContent>
        <div className="flex flex-col gap-2 p-2 min-w-[200px]">
          {advertisementUrl.map((ad, idx) => (
            <Button
              key={idx}
              as="a"
              className="justify-start"
              endContent={<DocumentTextIcon className="h-4 w-4" />}
              href={ad.url}
              target="_blank"
              variant="flat"
            >
              {ad.label ?? `Advertisement ${idx + 1}`}
            </Button>
          ))}
        </div>
      </PopoverContent>
    </Popover>
  );
};
