"use client";

import {
  Dropdown,
  DropdownTrigger,
  DropdownMenu,
  DropdownItem,
} from "@heroui/dropdown";
import { Button } from "@heroui/button";
import { useRouter, useSearchParams } from "next/navigation";

import { STATE_OPTIONS } from "@/lib/constants/states";
import DropdownField from "@/components/heroui/DropdownField";

export default function StateFilter() {
  const router = useRouter();
  const searchParams = useSearchParams();

  const selectedState = searchParams.get("state") ?? "all";

  const selectedLabel =
    STATE_OPTIONS.find((s) => s.value === selectedState)?.label ?? "All India";

  const onSelect = (key: string) => {
    const params = new URLSearchParams(searchParams.toString());

    if (key === "all") {
      params.delete("state");
    } else {
      params.set("state", key);
    }

    // Reset pagination if you have it
    params.delete("page");

    router.replace(`?${params.toString()}`, { scroll: false });
  };

  return (
    <DropdownField
      options={STATE_OPTIONS}
      selectedLabel={selectedLabel}
      selectedState={selectedState}
      onSelect={onSelect}
    />
  );
}
