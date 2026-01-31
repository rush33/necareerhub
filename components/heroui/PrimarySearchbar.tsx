"use client";

import { MagnifyingGlassIcon } from "@heroicons/react/24/outline";
import { Button } from "@heroui/button";
import { Input } from "@heroui/input";
import { useRouter, useSearchParams } from "next/navigation";
import { useEffect, useState } from "react";

const JobsSearchbar = () => {
  const router = useRouter();
  const searchParams = useSearchParams();

  // read initial value from URL
  const initialValue = searchParams.get("q") ?? "";
  const [value, setValue] = useState(initialValue);

  // debounce + sync URL
  useEffect(() => {
    const timer = setTimeout(() => {
      const params = new URLSearchParams(searchParams.toString());

      if (value.trim()) {
        params.set("q", value.trim());
      } else {
        params.delete("q");
      }

      router.push(`/?${params.toString()}`, {
        scroll: false,
      });
    }, 400);

    return () => clearTimeout(timer);
  }, [value]);

  return (
    <div className="relative mx-auto w-full max-w-3xl mt-6 lg:mt-0 md:mt-0">
      <div
        className="
          absolute -inset-0.5 rounded-2xl blur-xl opacity-75
          bg-gradient-to-r 
          from-blue-400/40 via-violet-500/40 to-blue-400/40
          dark:from-blue-600/60 dark:via-violet-600/60 dark:to-blue-600/60
          transition-all duration-500
        "
      />
      <div
        className="
          absolute -inset-0.5 rounded-[30px] blur-xl opacity-30
          bg-gradient-to-r 
          from-blue-600 via-purple-600 to-blue-600
          animate-pulse
        "
      />

      <div
        className="
          relative flex items-center gap-2 rounded-2xl p-2
          bg-white dark:bg-neutral-900/90
          border border-white/20 dark:border-white/10
          backdrop-blur-md
        "
      >
        <Input
          value={value}
          aria-label="Search jobs"
          placeholder="Search for jobs (e.g. RRB NTPC, Assam Police)..."
          startContent={
            <MagnifyingGlassIcon className="h-6 w-6 text-gray-400 dark:text-gray-500" />
          }
          type="search"
          onValueChange={setValue}
          classNames={{
            base: "flex-1 h-full",
            mainWrapper: "h-full",
            inputWrapper: [
              "h-full",
              "bg-transparent",
              "dark:bg-transparent",
              "border-none",
              "shadow-none",
              "px-2",
              "data-[hover=true]:bg-transparent",
              "data-[focus=true]:bg-transparent",
            ].join(" "),
            input:
              "text-base md:text-lg text-gray-900 dark:text-white placeholder:text-gray-400",
          }}
        />

        <Button
          color="primary"
          size="lg"
          className="rounded-xl px-8 font-semibold shadow-lg shadow-blue-500/20"
          onPress={() => {
            // optional: force sync immediately on button click
            const params = new URLSearchParams(searchParams.toString());

            if (value.trim()) {
              params.set("q", value.trim());
            } else {
              params.delete("q");
            }

            router.push(`/?${params.toString()}`, { scroll: false });
          }}
        >
          Find Jobs
        </Button>
      </div>
    </div>
  );
};

export default JobsSearchbar;
