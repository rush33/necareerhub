"use client";

import { MagnifyingGlassIcon } from "@heroicons/react/24/outline";
import { Button } from "@heroui/button";
import { Input } from "@heroui/input";
import { useRouter, useSearchParams } from "next/navigation";
import { useRef, useState } from "react";
import { usePostHog } from "posthog-js/react";

import { MIN_SEARCH_LENGTH } from "@/lib/constants/constants";

const JobsSearchbar = () => {
  const posthog = usePostHog();
  const router = useRouter();
  const searchParams = useSearchParams();

  const initialValue = searchParams.get("q") ?? "";
  const [value, setValue] = useState(initialValue);
  const [isError, setIsError] = useState(false);

  const lastSubmittedRef = useRef<string | null>(initialValue);

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();

    const trimmed = value.trim();

    if (trimmed.length > 0 && trimmed.length < MIN_SEARCH_LENGTH) {
      setIsError(true);

      return;
    }

    if (trimmed === lastSubmittedRef.current) return;

    const params = new URLSearchParams(searchParams.toString());

    params.set("q", trimmed);
    params.delete("page");

    router.push(`/?${params.toString()}`, { scroll: false });
    lastSubmittedRef.current = trimmed;
    setIsError(false);
    if (trimmed) posthog.capture("jobs_searched", { query: trimmed });
  }

  function handleClearIfEmpty(nextValue: string) {
    setValue(nextValue);

    if (isError && nextValue.trim().length >= MIN_SEARCH_LENGTH) {
      setIsError(false);
    }

    if (nextValue.trim().length === 0) {
      setIsError(false);

      if (lastSubmittedRef.current) {
        const params = new URLSearchParams(searchParams.toString());

        params.delete("q");
        params.delete("page");
        router.push(`/?${params.toString()}`, { scroll: false });
        lastSubmittedRef.current = null;
      }
    }
  }

  return (
    <form
      className="relative mx-auto w-full max-w-3xl mt-6 lg:mt-0 md:mt-0"
      onSubmit={handleSubmit}
    >
      {/* Base glow: Reduced from opacity-75 to opacity-40 in light mode */}
      <div className="absolute -inset-0.5 rounded-2xl blur-xl opacity-40 dark:opacity-75 bg-gradient-to-r from-blue-400/40 via-violet-500/40 to-blue-400/40" />

      {/* Pulse glow: Reduced from opacity-30 to opacity-10 in light mode */}
      <div className="absolute -inset-0 dark:-inset-0.5 rounded-[30px] blur-md dark:blur-xl opacity-10 dark:opacity-30 bg-gradient-to-r from-blue-600 via-purple-600 to-blue-600 animate-pulse" />

      <div className="relative flex flex-col gap-1">
        <div className="relative flex items-center gap-2 rounded-2xl p-2 bg-white dark:bg-neutral-900/90 border border-white/20 dark:border-white/10 backdrop-blur-md">
          <Input
            aria-label="Search jobs"
            classNames={{
              base: "flex-1 h-full",
              mainWrapper: "h-full",
              inputWrapper:
                "h-full bg-transparent border-none shadow-none px-2 data-[hover=true]:bg-transparent data-[focus=true]:bg-transparent",
              input:
                "text-xs md:text-sm text-gray-900 dark:text-white placeholder:text-gray-400",
              errorMessage: "absolute -bottom-7 left-2",
            }}
            errorMessage={
              isError
                ? `Please enter at least ${MIN_SEARCH_LENGTH} characters`
                : ""
            }
            isInvalid={isError}
            placeholder="Search for jobs (e.g. RRB NTPC, Assam Police)..."
            startContent={
              <MagnifyingGlassIcon className="h-6 w-6 text-gray-400 dark:text-gray-500" />
            }
            type="search"
            value={value}
            onValueChange={handleClearIfEmpty}
          />

          <Button
            className="px-4 md:px-8 rounded-xl font-semibold shadow-lg shadow-blue-500/20"
            color="primary"
            size="lg"
            type="submit"
          >
            Find Jobs
          </Button>
        </div>
      </div>
    </form>
  );
};

export default JobsSearchbar;
