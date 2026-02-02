"use client";

import { useRouter, useSearchParams } from "next/navigation";
import { startTransition } from "react";

import { QUALIFICATIONS } from "@/lib/constants/qualifications";

import CheckboxField from "../../heroui/CheckboxField";

const QualificationFilter = () => {
  const router = useRouter();
  const searchParams = useSearchParams();

  const selectedQualifications =
    searchParams.get("qualification") &&
    searchParams.get("qualification") !== "all"
      ? [searchParams.get("qualification")!]
      : [];

  const onChange = (values: string[]) => {
    const params = new URLSearchParams(searchParams.toString());

    if (values.length === 0 || values[0] === "all") {
      params.delete("qualification");
    } else {
      // enforce single select
      params.set("qualification", values[values.length - 1]);
    }

    params.delete("page");

    startTransition(() => {
      router.replace(`?${params.toString()}`, { scroll: false });
    });
  };

  return (
    <CheckboxField
      handleChange={onChange}
      label="Minimum Qualification"
      options={QUALIFICATIONS}
      values={selectedQualifications}
    />
  );
};

export default QualificationFilter;
