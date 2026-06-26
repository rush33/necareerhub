"use client";

import { Button } from "@heroui/button";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { useTransition } from "react";

import { BLOG_TYPE_OPTIONS } from "@/lib/constants/blogTypes";

type QuickBlogTypePillsProps = {
  className?: string;
};

export default function QuickBlogTypePills({
  className = "",
}: QuickBlogTypePillsProps) {
  const router = useRouter();
  const pathname = usePathname() ?? "/blog";
  const searchParams = useSearchParams();
  const [isPending, startTransition] = useTransition();

  const selectedType = searchParams?.get("type") ?? "all";

  const onSelect = (key: string) => {
    const params = new URLSearchParams(searchParams?.toString() ?? "");

    if (key === "all") {
      params.delete("type");
    } else {
      params.set("type", key);
    }

    // Reset pagination if applicable
    params.delete("page");

    const query = params.toString();

    startTransition(() => {
      router.replace(query ? `${pathname}?${query}` : pathname, {
        scroll: false,
      });
    });
  };

  return (
    <div className={`w-full ${className}`}>
      <div className="flex flex-wrap items-center gap-2 py-1">
        {BLOG_TYPE_OPTIONS.map((type) => (
          <Button
            key={type.value}
            className="min-w-fit"
            color={selectedType === type.value ? "secondary" : "default"}
            disabled={isPending}
            radius="lg"
            size="md"
            variant={selectedType === type.value ? "flat" : "bordered"}
            onPress={() => onSelect(type.value)}
          >
            {type.label}
          </Button>
        ))}
      </div>
    </div>
  );
}
