"use client";

import { useEffect } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { addToast } from "@heroui/toast";

export default function DepartmentsPageClientWrapper({
  children,
}: {
  children: React.ReactNode;
}) {
  const params = useSearchParams();
  const router = useRouter();

  useEffect(() => {
    if (params?.get("created") === "1") {
      addToast({
        title: "Added",
        variant: "solid",
        description: "Department added successfully",
        color: "success",
      });

      // Remove query param so toast doesn't repeat
      router.replace("/admin/departments");
    }
  }, [params, router]);

  return <>{children}</>;
}
