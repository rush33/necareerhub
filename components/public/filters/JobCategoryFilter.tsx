"use client";
import { useSearchParams, useRouter } from "next/navigation";
import { useTransition } from "react";

import { JOB_CATEGORIES } from "@/lib/constants/jobCategories";
import CheckboxField from "@/components/heroui/CheckboxField";

const JobCategoryFilter = () => {
  const router = useRouter();
  const searchParams = useSearchParams();
  const [isPending, startTransition] = useTransition();

  // Read from URL
  const categoryParam = searchParams?.get("category") ?? "";
  const selectedCategories = categoryParam ? categoryParam.split(",") : [];

  const onChange = (values: string[]) => {
    const params = new URLSearchParams(searchParams?.toString() ?? "");

    if (values.length === 0) {
      params.delete("category");
    } else {
      params.set("category", values.join(","));
    }

    // Reset pagination
    params.delete("page");

    startTransition(() => {
      router.replace(`?${params.toString()}`, { scroll: false });
    });
  };

  return (
    <CheckboxField
      handleChange={onChange}
      isDisabled={isPending}
      label="Job Category"
      options={JOB_CATEGORIES}
      values={selectedCategories}
    />
  );
};

export default JobCategoryFilter;
