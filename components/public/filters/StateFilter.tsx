"use client";

import { useRouter, useSearchParams } from "next/navigation";
import { useTransition } from "react";

import { STATE_OPTIONS } from "@/lib/constants/states";
import DropdownField from "@/components/heroui/DropdownField";

export default function StateFilter() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const [isPending, startTransition] = useTransition();

  const selectedState = searchParams?.get("state") ?? "all";

  const selectedLabel =
    STATE_OPTIONS.find((s) => s.value === selectedState)?.label ?? "All India";

  const onSelect = (key: string) => {
    const params = new URLSearchParams(searchParams?.toString() ?? "");

    if (key === "all") {
      params.delete("state");
    } else {
      params.set("state", key);
    }

    params.delete("page");

    startTransition(() => {
      router.replace(`?${params.toString()}`, { scroll: false });
    });
  };

  return (
    <>
      <label
        className="text-small font-bold text-default-600 mb-2 block"
        htmlFor="state-filter"
      >
        State
      </label>
      <DropdownField
        isDisabled={isPending}
        options={STATE_OPTIONS}
        selectedLabel={selectedLabel}
        selectedState={selectedState}
        title="Select state"
        onSelectionChange={onSelect}
      />
    </>
  );
}
