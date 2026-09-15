"use client";

import type { FunctionalAreaOption } from "@/types/onboarding";

import { useEffect, useState, useTransition } from "react";
import { Input } from "@heroui/input";
import { Skeleton } from "@heroui/skeleton";
import { motion } from "framer-motion";

import OnboardingBottomBar from "@/components/onboarding/OnboardingBottomBar";
import AutocompleteField from "@/components/heroui/AutocompleteField";
import { createClient } from "@/lib/supabase/client";

import { saveFunctionalArea } from "./actions";

export default function FunctionalAreaForm() {
  const [functionalAreas, setFunctionalAreas] = useState<
    FunctionalAreaOption[]
  >([]);
  const [selectedFunctionalAreaId, setSelectedFunctionalAreaId] = useState("");
  const [years, setYears] = useState("");

  const [error, setError] = useState("");
  const [isFetching, setIsFetching] = useState(true);
  const [isPending, startTransition] = useTransition();

  useEffect(() => {
    async function loadData() {
      const supabase = createClient();

      const {
        data: { user },
        error: userError,
      } = await supabase.auth.getUser();

      if (userError || !user) {
        setIsFetching(false);

        return;
      }

      const [
        { data: faData, error: faError },
        { data: expData, error: expError },
      ] = await Promise.all([
        supabase
          .from("master_functional_areas")
          .select("id, name")
          .order("id", { ascending: true }),

        supabase
          .from("user_experiences")
          .select("exp_years, functional_area_id")
          .eq("user_id", user.id)
          .maybeSingle(),
      ]);

      if (faData) {
        setFunctionalAreas(faData);
      }

      if (expData) {
        setYears(expData.exp_years.toString());
        setSelectedFunctionalAreaId(expData.functional_area_id.toString());
      }

      setIsFetching(false);
    }

    loadData();
  }, []);

  const handleYearsChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    // Only allow positive integers (digits only)
    const val = e.target.value.replace(/[^0-9]/g, "");

    if (val && Number(val) > 40) {
      setError("Years of experience must be between 0 and 40.");
    } else {
      setError("");
    }
    setYears(val);
  };

  const dropdownOptions = functionalAreas.map((fa) => ({
    value: fa.id.toString(),
    label: fa.name,
  }));

  function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();

    const yearsNum = Number(years);

    if (
      !years ||
      isNaN(yearsNum) ||
      !Number.isInteger(yearsNum) ||
      yearsNum < 0 ||
      yearsNum > 40
    ) {
      setError("Years of experience must be a whole number between 0 and 40.");

      return;
    }

    if (!selectedFunctionalAreaId) {
      setError("Please select your functional area.");

      return;
    }

    setError("");

    startTransition(async () => {
      const result = await saveFunctionalArea(
        yearsNum,
        Number(selectedFunctionalAreaId),
      );

      if (result.error) {
        setError(result.error);

        return;
      }

      window.location.href = "/onboarding/contact";
    });
  }

  if (isFetching) {
    return (
      <div className="text-slate-900 dark:text-white">
        <div className="mx-auto flex w-full max-w-md md:max-w-2xl flex-col px-4 pb-10 pt-10 md:pt-16">
          <div className="space-y-6">
            <Skeleton className="h-12 w-3/4 rounded-lg bg-slate-200 dark:bg-white/10" />
            <Skeleton className="h-8 w-1/2 rounded-lg bg-slate-200 dark:bg-white/10" />
          </div>
          <div className="mt-12 md:mt-16 space-y-14">
            <div className="space-y-5">
              <Skeleton className="h-4 w-32 rounded bg-slate-200 dark:bg-white/10" />
              <Skeleton className="h-12 w-full rounded bg-slate-200 dark:bg-white/10" />
            </div>
            <div className="space-y-5">
              <Skeleton className="h-4 w-32 rounded bg-slate-200 dark:bg-white/10" />
              <Skeleton className="h-12 w-full rounded bg-slate-200 dark:bg-white/10" />
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="text-slate-900 dark:text-white">
      <div className="mx-auto flex w-full max-w-md md:max-w-2xl flex-col px-4 pb-10 pt-10 md:pt-16">
        {/* Hero */}
        <motion.div
          animate={{ opacity: 1, y: 0 }}
          className="space-y-8"
          initial={{ opacity: 0, y: 15 }}
          transition={{ duration: 0.4, ease: "easeOut" }}
        >
          <div className="space-y-6">
            <h1 className="text-4xl font-black leading-[1.1] tracking-[-0.05em] text-slate-900 dark:text-[#ece9ff]">
              Tell us about your
              <br />{" "}
              <span className="bg-gradient-to-r from-[#9d31bd] to-[#d98cff] dark:from-[#d98cff] dark:to-[#f0a3ff] bg-clip-text text-transparent">
                experience.
              </span>
            </h1>

            <p className="max-w-[320px] text-sm text-slate-600 dark:text-[#c5bdd6] md:max-w-md md:text-base">
              Some jobs require prior experience. We&apos;ll only show you the
              ones you qualify for.
            </p>
          </div>
        </motion.div>

        {/* Form */}
        <motion.div
          animate={{ opacity: 1, y: 0 }}
          className="mt-12 md:mt-16 flex-1"
          initial={{ opacity: 0, y: 20 }}
          transition={{ duration: 0.4, delay: 0.15, ease: "easeOut" }}
        >
          <form
            className="space-y-14"
            id="functional-area-form"
            onSubmit={onSubmit}
          >
            {/* Years */}
            <div className="space-y-5">
              <p className="text-xs font-bold uppercase tracking-[0.08em] text-slate-500 dark:text-[#c7bfd2]">
                Experience in years
              </p>

              <Input
                classNames={{
                  base: "w-full",
                  mainWrapper: "w-full",
                  inputWrapper:
                    "!bg-transparent shadow-none border-0 border-b border-slate-300 dark:border-[#5d516e] rounded-none px-0 data-[hover=true]:bg-transparent group-data-[focus=true]:bg-transparent group-data-[focus=true]:border-[#9d31bd] dark:group-data-[focus=true]:border-[#d98cff]",
                  input:
                    "text-sm text-slate-950 dark:text-[#f5f2ff] placeholder:text-slate-400 dark:placeholder:text-[#7c7392] md:text-base",
                }}
                disabled={isPending}
                maxLength={2}
                name="years"
                placeholder="e.g. 2"
                type="text"
                value={years}
                variant="flat"
                onChange={handleYearsChange}
              />
            </div>

            {/* Functional Area */}
            <div className="space-y-5">
              <p className="text-xs font-bold uppercase tracking-[0.08em] text-slate-500 dark:text-[#c7bfd2]">
                Experience Area
              </p>

              <AutocompleteField
                isDisabled={isPending}
                label="Select functional area"
                options={dropdownOptions}
                placeholder="Type to search functional area…"
                selectedValue={selectedFunctionalAreaId}
                onSelectionChange={setSelectedFunctionalAreaId}
              />
            </div>

            {/* Error Banner */}
            {error && (
              <div className="rounded-2xl border border-red-500/20 bg-red-500/10 p-4">
                <p className="text-sm font-medium text-red-600 dark:text-red-300 md:text-base">
                  {error}
                </p>
              </div>
            )}

            {/* Reusable Bottom Bar */}
          </form>
        </motion.div>
        <OnboardingBottomBar
          formId="functional-area-form"
          isSubmit
          backHref="/onboarding/experience"
          isDisabled={isPending || !years || !selectedFunctionalAreaId}
          isLoading={isPending}
        />
      </div>
    </div>
  );
}
