"use client";

import { MagnifyingGlassIcon } from "@heroicons/react/24/outline";
import { Button } from "@heroui/button";
import { Input } from "@heroui/input";
import { useRouter, useSearchParams } from "next/navigation";
import { useEffect, useRef, useState } from "react";

const MIN_SEARCH_LENGTH = 3;

const JobsSearchbar = () => {
  const router = useRouter();
  const searchParams = useSearchParams();

  const initialValue = searchParams.get("q") ?? "";
  const [value, setValue] = useState(initialValue);

  // prevents duplicate submissions
  const lastSubmittedRef = useRef<string | null>(initialValue);

  // 🔁 Debounced typing → URL sync
  useEffect(() => {
    const trimmed = value.trim();

    // reset search if empty or too short
    if (trimmed.length === 0 || trimmed.length < MIN_SEARCH_LENGTH) {
      const params = new URLSearchParams(searchParams.toString());

      params.delete("q");

      router.push(`/?${params.toString()}`, { scroll: false });
      lastSubmittedRef.current = null;

      return;
    }

    const timer = setTimeout(() => {
      if (trimmed === lastSubmittedRef.current) return;

      const params = new URLSearchParams(searchParams.toString());

      params.set("q", trimmed);

      router.push(`/?${params.toString()}`, { scroll: false });
      lastSubmittedRef.current = trimmed;
    }, 300);

    return () => clearTimeout(timer);
  }, [value]);

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();

    const trimmed = value.trim();

    // guards
    if (trimmed.length < MIN_SEARCH_LENGTH) return;
    if (trimmed === lastSubmittedRef.current) return;

    const params = new URLSearchParams(searchParams.toString());

    params.set("q", trimmed);

    router.push(`/?${params.toString()}`, { scroll: false });
    lastSubmittedRef.current = trimmed;
  }

  return (
    <form
      className="relative mx-auto w-full max-w-3xl mt-6 lg:mt-0 md:mt-0"
      onSubmit={handleSubmit}
    >
      <div className="absolute -inset-0.5 rounded-2xl blur-xl opacity-75 bg-gradient-to-r from-blue-400/40 via-violet-500/40 to-blue-400/40" />
      <div className="absolute -inset-0.5 rounded-[30px] blur-xl opacity-30 bg-gradient-to-r from-blue-600 via-purple-600 to-blue-600 animate-pulse" />

      <div className="relative flex items-center gap-2 rounded-2xl p-2 bg-white dark:bg-neutral-900/90 border border-white/20 dark:border-white/10 backdrop-blur-md">
        <Input
          aria-label="Search jobs"
          classNames={{
            base: "flex-1 h-full",
            mainWrapper: "h-full",
            inputWrapper:
              "h-full bg-transparent border-none shadow-none px-2 data-[hover=true]:bg-transparent data-[focus=true]:bg-transparent",
            input:
              "text-base md:text-lg text-gray-900 dark:text-white placeholder:text-gray-400",
          }}
          placeholder="Search for jobs (e.g. RRB NTPC, Assam Police)..."
          startContent={
            <MagnifyingGlassIcon className="h-6 w-6 text-gray-400 dark:text-gray-500" />
          }
          type="search"
          value={value}
          onValueChange={setValue}
        />

        <Button
          className="rounded-xl px-8 font-semibold shadow-lg shadow-blue-500/20"
          color="primary"
          size="lg"
          type="submit"
        >
          Find Jobs
        </Button>
      </div>
    </form>
  );
};

export default JobsSearchbar;
