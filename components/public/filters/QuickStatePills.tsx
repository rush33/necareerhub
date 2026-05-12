"use client";

import { Button } from "@heroui/button";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { useTransition } from "react";

import { STATE_OPTIONS } from "@/lib/constants/states";

type QuickStatePillsProps = {
  className?: string;
};

export default function QuickStatePills({
  className = "",
}: QuickStatePillsProps) {
  const router = useRouter();
  const pathname = usePathname() ?? "/";
  const searchParams = useSearchParams();
  const [isPending, startTransition] = useTransition();

  const selectedState = searchParams?.get("state") ?? "all";

  const onSelect = (key: string) => {
    const params = new URLSearchParams(searchParams?.toString() ?? "");

    if (key === "all") {
      params.delete("state");
    } else {
      params.set("state", key);
    }

    params.delete("page");

    const query = params.toString();

    startTransition(() => {
      router.replace(query ? `${pathname}?${query}` : pathname, {
        scroll: false,
      });
    });
  };

  return (
    <div
      className={`overflow-x-auto [scrollbar-width:none] [-ms-overflow-style:none] [&::-webkit-scrollbar]:hidden ${className}`}
    >
      <div className="flex items-center gap-2 min-w-max pr-1">
        {STATE_OPTIONS.map((state) => (
          <Button
            key={state.value}
            className="min-w-fit"
            color={selectedState === state.value ? "secondary" : "default"}
            disabled={isPending}
            radius="lg"
            size="md"
            variant={selectedState === state.value ? "flat" : "bordered"}
            onPress={() => onSelect(state.value)}
          >
            {state.label}
          </Button>
        ))}
      </div>
    </div>
  );
}
