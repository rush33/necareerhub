import { Button } from "@heroui/button";

import { STATE_OPTIONS } from "@/lib/constants/states";

type QuickStatePillsLoadingProps = {
  className?: string;
};

export default function QuickStatePillsLoading({
  className = "",
}: QuickStatePillsLoadingProps) {
  return (
    <div
      className={`overflow-x-auto [scrollbar-width:none] [-ms-overflow-style:none] [&::-webkit-scrollbar]:hidden ${className}`}
    >
      <div className="flex items-center gap-2 min-w-max pr-1">
        {STATE_OPTIONS.map((state, index) => (
          <Button
            key={state.value}
            disabled
            className="min-w-fit"
            color={index === 0 ? "secondary" : "default"} // "All" appears selected
            radius="lg"
            size="md"
            variant={index === 0 ? "flat" : "bordered"}
          >
            {state.label}
          </Button>
        ))}
      </div>
    </div>
  );
}
