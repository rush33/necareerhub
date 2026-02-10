"use client";

import { useState, useTransition } from "react";
import { Card, CardBody, CardHeader } from "@heroui/card";
import { Button } from "@heroui/button";
import { Progress } from "@heroui/progress";
import { Checkbox } from "@heroui/checkbox";

import { JOB_CATEGORIES } from "@/lib/constants/jobCategories";
import { PreferencesPageProps } from "@/types/onboarding";

import { savePreferences } from "./actions";

export default function PreferencesPage({ userName }: PreferencesPageProps) {
  const [selectedCategories, setSelectedCategories] = useState<string[]>([]);
  const [error, setError] = useState("");
  const [isPending, startTransition] = useTransition();

  const MAX_CATEGORIES = 3;
  const isValid = selectedCategories.length > 0;

  function handleChange(value: string, isChecked: boolean) {
    if (isChecked) {
      if (selectedCategories.length >= MAX_CATEGORIES) return;
      setSelectedCategories((prev) => [...prev, value]);
    } else {
      setSelectedCategories((prev) => prev.filter((cat) => cat !== value));
    }
  }

  function onSubmit(formData: FormData) {
    setError("");

    selectedCategories.forEach((cat) => formData.append("categories", cat));

    startTransition(async () => {
      try {
        await savePreferences(formData);
      } catch (err) {
        setError(err instanceof Error ? err.message : "Something went wrong");
      }
    });
  }

  return (
    <div className="flex min-h-screen items-center justify-center">
      <Card
        isBlurred
        className="w-full max-w-2xl border border-white/10 bg-white/5 shadow-2xl"
      >
        <CardHeader className="flex flex-col gap-3 px-6 pt-6 sm:px-8 sm:pt-8">
          <Progress
            className="w-full"
            color="secondary"
            size="sm"
            value={100}
          />

          {userName && (
            <div>
              <h2 className="font-bold text-white items-start text-2xl mt-2 md:text-4xl md:mt-6">
                Welcome, {userName?.split(" ")[0]}!
              </h2>
            </div>
          )}

          <div className="text-center mt-2 md:mt-4">
            <h1 className="text-base md:text-xl font-medium text-white">
              What jobs are you interested in?
            </h1>
            <p className="mt-2 text-xs text-white/70 md:text-sm">
              We&apos;ll send you alerts only for the jobs you care about. You
              can change these later in settings.
            </p>
          </div>
        </CardHeader>

        <CardBody className="gap-6 px-6 pb-6 sm:px-8 sm:pb-8">
          <form action={onSubmit} className="space-y-6">
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <p className="text-xs text-white/60">
                  Select up to {MAX_CATEGORIES} categories
                </p>
                <span className="text-xs text-white/60">
                  {selectedCategories.length}/{MAX_CATEGORIES} selected
                </span>
              </div>

              <div className="space-y-3">
                {JOB_CATEGORIES.map((category) => {
                  const isSelected = selectedCategories.includes(
                    category.value,
                  );

                  const isDisabled =
                    isPending ||
                    (!isSelected &&
                      selectedCategories.length >= MAX_CATEGORIES);

                  return (
                    <div
                      key={category.value}
                      className={`rounded-lg border transition-colors ${
                        isSelected
                          ? "border-violet-500/50 bg-violet-500/10"
                          : "border-white/10 bg-white/5"
                      } ${isDisabled ? "opacity-50" : ""}`}
                    >
                      <Checkbox
                        classNames={{
                          base: "w-full max-w-full m-0 px-4 ",
                          wrapper: isSelected ? "border-violet-500" : "",
                          label: "text-white w-full",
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
            </div>

            {error && (
              <div className="rounded-lg border border-red-500/20 bg-red-500/10 p-3">
                <p className="text-sm text-red-400">{error}</p>
              </div>
            )}

            <div className="flex gap-3">
              <Button
                className="flex-1 border-white/10 text-white"
                isDisabled={isPending}
                size="md"
                type="button"
                variant="bordered"
                onPress={() => (window.location.href = "/onboarding/profile")}
              >
                Back
              </Button>

              <Button
                className="flex-1"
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
        </CardBody>
      </Card>
    </div>
  );
}
