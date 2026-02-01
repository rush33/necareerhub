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
    <Dropdown>
      <DropdownTrigger>
        <Button className="w-full justify-between" variant="bordered">
          {selectedLabel}
        </Button>
      </DropdownTrigger>

      <DropdownMenu
        aria-label="Select state"
        selectedKeys={[selectedState]}
        selectionMode="single"
        onAction={(key) => onSelect(String(key))}
      >
        {STATE_OPTIONS.map((state) => (
          <DropdownItem key={state.value}>{state.label}</DropdownItem>
        ))}
      </DropdownMenu>
    </Dropdown>
  );
}
