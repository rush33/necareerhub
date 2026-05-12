"use client";

import { useRouter, useSearchParams } from "next/navigation";
import { useTransition } from "react";

import { QUALIFICATIONS } from "@/lib/constants/qualifications";
import DropdownField from "@/components/heroui/DropdownField";

const QualificationFilter = () => {
  const router = useRouter();
  const searchParams = useSearchParams();
  const [isPending, startTransition] = useTransition();

  // 1. Get single string value (default to "all")
  const selectedQual = searchParams?.get("qualification") ?? "all";

  // 2. Find the correct label to display on the button
  const selectedLabel =
    QUALIFICATIONS.find((q) => q.value === selectedQual)?.label ??
    "Minimum Qualification";

  // 3. Update handler to accept a single string key
  const onSelect = (key: string) => {
    const params = new URLSearchParams(searchParams?.toString() ?? "");

    if (key === "all") {
      params.delete("qualification");
    } else {
      params.set("qualification", key);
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
        htmlFor="qualification-filter"
      >
        Minimum Qualification
      </label>
      <DropdownField
        isDisabled={isPending}
        options={QUALIFICATIONS}
        selectedLabel={selectedLabel}
        selectedState={selectedQual}
        title="Select qualification"
        onSelectionChange={onSelect}
      />
    </>
  );
};

export default QualificationFilter;
