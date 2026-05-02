"use client";

import { useState, useTransition } from "react";
import { Card, CardBody, CardHeader } from "@heroui/card";
import { Button } from "@heroui/button";
import { Progress } from "@heroui/progress";
import { Checkbox } from "@heroui/checkbox";
import { usePostHog } from "posthog-js/react";

import {
  JOB_CATEGORIES,
  MAX_CATEGORIES_FOR_ALERTS,
} from "@/lib/constants/jobCategories";
import { PreferencesPageProps } from "@/types/onboarding";

import { savePreferences } from "./actions";

export default function PreferencesPage({ userName }: PreferencesPageProps) {
  const posthog = usePostHog();
  const [selectedCategories, setSelectedCategories] = useState<string[]>([]);
  const [error, setError] = useState("");
  const [isPending, startTransition] = useTransition();

  const isValid = selectedCategories.length > 0;

  function handleChange(value: string, isChecked: boolean) {
    if (isChecked) {
      if (selectedCategories.length >= MAX_CATEGORIES_FOR_ALERTS) return;
      setSelectedCategories((prev) => [...prev, value]);
    } else {
      setSelectedCategories((prev) => prev.filter((cat) => cat !== value));
    }
  }

  function onSubmit(formData: FormData) {
    setError("");

    selectedCategories.forEach((cat) => formData.append("categories", cat));
    startTransition(async () => {
      const result = await savePreferences(formData);

      if (result?.error) {
        setError(result.error);
      } else {
        posthog.capture("onboarding_completed", {
          categories: selectedCategories,
          category_count: selectedCategories.length,
        });
      }
    });
  }

  return (
    <div className="flex min-h-[calc(100vh-68px)] items-center justify-center">
      <Card
        isBlurred
        className="w-full max-w-2xl border border-default-200 bg-white/50 dark:bg-transparent flex flex-col"
        shadow="none"
        style={{ maxHeight: "calc(100vh - 100px)" }}
      >
        <CardHeader className="flex flex-col gap-3 px-4 pt-6 sm:pt-8 flex-shrink-0">
          <Progress
            className="w-full"
            color="secondary"
            size="sm"
            value={100}
          />
          <div className="text-center mt-2 md:mt-4">
            <h1 className="text-base md:text-xl font-medium">
              {userName && (
                <span className="font-bold">Hi {userName.split(" ")[0]},</span>
              )}{" "}
              what jobs are you interested in?
            </h1>
            <p className="text-xs md:text-sm text-default-600">
              We&apos;ll send you alerts only for the jobs you care about.
            </p>
          </div>
        </CardHeader>

        <form action={onSubmit} className="flex flex-col flex-1 min-h-0">
          <CardBody className="flex flex-col flex-1 min-h-0 px-6 pb-0 gap-0">
            {/* Counter row */}
            <div className="flex items-center justify-between mb-3 flex-shrink-0">
              <p className="text-xs text-default-500">
                Select up to {MAX_CATEGORIES_FOR_ALERTS} categories
              </p>
              <span className="text-xs text-default-500">
                {selectedCategories.length}/{MAX_CATEGORIES_FOR_ALERTS} selected
              </span>
            </div>

            {/* Scrollable categories */}
            <div className="overflow-y-auto overflow-x-hidden flex-1 space-y-3 pr-1">
              {JOB_CATEGORIES.map((category) => {
                const isSelected = selectedCategories.includes(category.value);
                const isDisabled =
                  isPending ||
                  (!isSelected &&
                    selectedCategories.length >= MAX_CATEGORIES_FOR_ALERTS);

                return (
                  <div
                    key={category.value}
                    className={`rounded-lg border transition-colors ${
                      isSelected
                        ? "border-violet-500/50 bg-violet-500/10"
                        : "border-default-200 bg-white/5"
                    } ${isDisabled ? "opacity-50" : ""}`}
                  >
                    <Checkbox
                      classNames={{
                        base: "w-full max-w-full m-0 px-4",
                        wrapper: isSelected ? "border-violet-500" : "",
                        label: "w-full",
                      }}
                      isDisabled={isDisabled}
                      isSelected={isSelected}
                      onValueChange={(checked) =>
                        handleChange(category.value, checked)
                      }
                    >
                      <div className="flex w-full items-center justify-between text-xs md:text-base md:py-1">
                        <span>{category.label}</span>
                        {isSelected && (
                          <span className="text-xs text-violet-400">✓</span>
                        )}
                      </div>
                    </Checkbox>
                  </div>
                );
              })}
            </div>
          </CardBody>

          {/* Sticky footer */}
          <div className="flex-shrink-0 px-6 py-4 border-t border-default-200">
            {error && (
              <div className="rounded-lg border border-red-500/20 bg-red-500/10 p-3 mb-3">
                <p className="text-sm text-red-400">{error}</p>
              </div>
            )}
            <Button
              className="w-full"
              color="secondary"
              isDisabled={!isValid}
              isLoading={isPending}
              size="md"
              type="submit"
            >
              Finish
            </Button>
          </div>
        </form>
      </Card>
    </div>
  );
}
