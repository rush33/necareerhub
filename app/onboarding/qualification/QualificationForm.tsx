"use client";

import { useEffect, useMemo, useState, useTransition } from "react";
import { Button } from "@heroui/button";
import {
  Modal,
  ModalBody,
  ModalContent,
  ModalFooter,
  ModalHeader,
} from "@heroui/modal";
import { LuPlus, LuTrash2 } from "react-icons/lu";
import { Skeleton } from "@heroui/skeleton";
import { motion } from "framer-motion";

import AutocompleteField from "@/components/heroui/AutocompleteField";
import OnboardingBottomBar from "@/components/onboarding/OnboardingBottomBar";
import { createClient } from "@/lib/supabase/client";

import { saveQualifications, SaveQualificationInput } from "./actions";

type FormQualification = {
  id: string;
  levelId: string;
  degreeId: string;
  specializationId: string;
};

type MasterLevel = {
  id: number;
  name: string;
};

type MasterDegree = {
  id: number;
  name: string;
  qualification_level_id: number;
};

type MasterSpecialization = {
  id: number;
  name: string;
  degree_id: number | null;
};

type SpecializationFieldConfig = {
  label: string;
  placeholder: string;
  isDisabled: boolean;
};

function normalizeText(value: string) {
  return value
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, " ")
    .trim();
}

function getSpecializationFieldConfig(
  degreeName?: string,
): SpecializationFieldConfig {
  const normalized = normalizeText(degreeName ?? "");
  const compact = normalized.replace(/\s+/g, "");

  if (
    normalized.includes("10th") ||
    normalized.includes("10 th") ||
    normalized.includes("class 10") ||
    normalized.includes("matric") ||
    normalized.includes("hslc")
  ) {
    return {
      label: "Specialization",
      placeholder: "Not required for Class 10",
      isDisabled: true,
    };
  }

  if (
    normalized.includes("12th") ||
    normalized.includes("12 th") ||
    normalized.includes("class 12") ||
    normalized.includes("intermediate") ||
    normalized.includes("hs")
  ) {
    return {
      label: "Stream",
      placeholder: "Type to search stream…",
      isDisabled: false,
    };
  }

  if (normalized.includes("iti")) {
    return {
      label: "Trade",
      placeholder: "Type to search trade…",
      isDisabled: false,
    };
  }

  if (normalized.includes("diploma")) {
    return {
      label: "Branch",
      placeholder: "Type to search branch…",
      isDisabled: false,
    };
  }

  if (compact.includes("btech") || compact.includes("bacheloroftechnology")) {
    return {
      label: "Branch",
      placeholder: "Type to search branch…",
      isDisabled: false,
    };
  }

  if (
    normalized.includes("post graduate") ||
    normalized.includes("post graduation") ||
    normalized.includes("postgraduate")
  ) {
    return {
      label: "Specialization",
      placeholder: "Type to search specialisation…",
      isDisabled: false,
    };
  }

  if (
    normalized.includes("graduate") ||
    normalized.includes("graduation") ||
    normalized.includes("bachelor") ||
    normalized.includes("ug")
  ) {
    return {
      label: "Specialization",
      placeholder: "Type to search specialisation…",
      isDisabled: false,
    };
  }

  if (normalized.includes("phd") || normalized.includes("doctorate")) {
    return {
      label: "Specialization",
      placeholder: "Type to search specialisation…",
      isDisabled: false,
    };
  }

  return {
    label: "Specialization",
    placeholder: "Type to search specialisation…",
    isDisabled: false,
  };
}

export default function QualificationForm() {
  const [qualifications, setQualifications] = useState<FormQualification[]>([
    {
      id: crypto.randomUUID(),
      levelId: "",
      degreeId: "",
      specializationId: "",
    },
  ]);

  const [masterLevels, setMasterLevels] = useState<MasterLevel[]>([]);
  const [masterDegrees, setMasterDegrees] = useState<MasterDegree[]>([]);
  const [masterSpecializations, setMasterSpecializations] = useState<
    MasterSpecialization[]
  >([]);

  const [error, setError] = useState("");
  const [isFetching, setIsFetching] = useState(true);
  const [isPending, startTransition] = useTransition();
  const [isConfirmOpen, setIsConfirmOpen] = useState(false);

  useEffect(() => {
    let isMounted = true;

    async function loadData() {
      try {
        setIsFetching(true);
        const supabase = createClient();

        const [levelsRes, degreesRes, specsRes, userQualsRes] =
          await Promise.all([
            supabase
              .from("master_qualification_levels")
              .select("id, name")
              .order("id"),
            supabase
              .from("master_degrees")
              .select("id, name, qualification_level_id")
              .order("name"),
            supabase
              .from("master_specializations")
              .select("id, name, degree_id")
              .order("name"),
            supabase
              .from("user_qualifications")
              .select("qualification_level_id, degree_id, specialization_id"),
          ]);

        if (!isMounted) return;

        if (levelsRes.error) throw levelsRes.error;
        if (degreesRes.error) throw degreesRes.error;
        if (specsRes.error) throw specsRes.error;
        if (userQualsRes.error) throw userQualsRes.error;

        setMasterLevels(levelsRes.data ?? []);
        setMasterDegrees(degreesRes.data ?? []);
        setMasterSpecializations(specsRes.data ?? []);

        if (userQualsRes.data?.length) {
          setQualifications(
            userQualsRes.data.map((q) => ({
              id: crypto.randomUUID(),
              levelId: q.qualification_level_id
                ? String(q.qualification_level_id)
                : "",
              degreeId: q.degree_id ? String(q.degree_id) : "",
              specializationId: q.specialization_id
                ? String(q.specialization_id)
                : "",
            })),
          );
        }
      } catch {
        setError("Failed to load qualification data.");
      } finally {
        if (isMounted) setIsFetching(false);
      }
    }

    loadData();

    return () => {
      isMounted = false;
    };
  }, []);

  // ============================================
  // Memoized lookups & global options
  // ============================================

  const levelOptions = useMemo(() => {
    return masterLevels.map((level) => ({
      label: level.name,
      value: String(level.id),
    }));
  }, [masterLevels]);

  const degreeMap = useMemo(
    () => new Map(masterDegrees.map((d) => [String(d.id), d.name])),
    [masterDegrees],
  );

  // ============================================
  // Helpers
  // ============================================

  function addQualification() {
    setQualifications((prev) => [
      ...prev,
      {
        id: crypto.randomUUID(),
        levelId: "",
        degreeId: "",
        specializationId: "",
      },
    ]);
  }

  function removeQualification(id: string) {
    if (qualifications.length === 1) return;
    setQualifications((prev) => prev.filter((q) => q.id !== id));
  }

  function updateQualification(
    id: string,
    updates: Partial<FormQualification>,
  ) {
    setQualifications((prev) =>
      prev.map((q) => {
        if (q.id !== id) return q;

        if (updates.levelId !== undefined && updates.levelId !== q.levelId) {
          return {
            ...q,
            levelId: updates.levelId,
            degreeId: "",
            specializationId: "",
          };
        }
        if (updates.degreeId !== undefined && updates.degreeId !== q.degreeId) {
          return { ...q, degreeId: updates.degreeId, specializationId: "" };
        }

        return { ...q, ...updates };
      }),
    );
  }

  function submitQualifications() {
    if (qualifications.some((q) => !q.levelId || !q.degreeId)) {
      setError(
        "Please select both qualification level and degree for all qualifications.",
      );

      return;
    }
    setError("");

    const payload: SaveQualificationInput[] = qualifications.map((q) => ({
      qualification_level_id: Number(q.levelId),
      degree_id: Number(q.degreeId),
      specialization_id: q.specializationId ? Number(q.specializationId) : null,
    }));

    startTransition(async () => {
      const result = await saveQualifications(payload);

      if (result.error) {
        setError(result.error);
      }
      window.location.href = "/onboarding/identity";
    });
  }

  function handleNextClick() {
    setIsConfirmOpen(true);
  }

  function handleConfirmContinue() {
    setIsConfirmOpen(false);
    submitQualifications();
  }

  // ============================================
  // Loading State
  // ============================================

  if (isFetching) {
    return (
      <div className="text-slate-900 dark:text-white">
        <div className="mx-auto flex w-full max-w-xl flex-col px-5 pb-10 pt-10 md:px-6 md:pt-16">
          <div className="space-y-6">
            <Skeleton className="h-14 w-3/4 rounded-2xl bg-slate-200 dark:bg-white/10" />
            <Skeleton className="h-8 w-1/2 rounded-2xl bg-slate-200 dark:bg-white/10" />
          </div>
          <div className="mt-12 space-y-6">
            <Skeleton className="h-[220px] w-full rounded-3xl bg-slate-200 dark:bg-white/10" />
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="text-slate-900 dark:text-white">
      <div className="mx-auto flex w-full max-w-xl flex-col px-5 pb-10 pt-10 md:px-6 md:pt-16">
        {/* Hero Header */}
        <motion.div
          animate={{ opacity: 1, y: 0 }}
          className="space-y-6 md:text-center"
          initial={{ opacity: 0, y: 15 }}
          transition={{ duration: 0.4, ease: "easeOut" }}
        >
          <h1 className="text-4xl font-black leading-[1] tracking-[-0.05em] text-slate-900 dark:text-[#ece9ff] md:text-5xl">
            What have you
            <br />
            studied?
          </h1>
          <p className="mx-auto max-w-2xl text-lg leading-8 text-slate-600 dark:text-[#c5bdd6]">
            Add all your qualifications. We&apos;ll match you only to jobs you
            are eligible for.
          </p>
        </motion.div>

        {/* Dynamic Form Area */}
        <motion.div
          animate={{ opacity: 1, y: 0 }}
          className="w-full flex flex-col"
          initial={{ opacity: 0, y: 20 }}
          transition={{ duration: 0.4, delay: 0.15, ease: "easeOut" }}
        >
          <div className="mt-12 space-y-6">
            {qualifications.map((q, index) => {
              const degreeOptions = masterDegrees
                .filter((d) => d.qualification_level_id === Number(q.levelId))
                .map((d) => ({ label: d.name, value: String(d.id) }));
              const degreeName = degreeMap.get(q.degreeId);
              const specializationConfig =
                getSpecializationFieldConfig(degreeName);

              const specOptions = q.degreeId
                ? masterSpecializations
                    .filter((s) => s.degree_id === Number(q.degreeId))
                    .map((s) => ({ label: s.name, value: String(s.id) }))
                : [];

              return (
                <div
                  key={q.id}
                  className="rounded-3xl border border-slate-200 bg-slate-50/50 p-5 shadow-sm dark:border-white/5 dark:bg-white/[0.02] md:p-6"
                >
                  <div className="space-y-6">
                    {/* Card Header */}
                    <div className="flex items-center justify-between">
                      <span className="text-xs font-bold uppercase tracking-[0.18em] text-[#9d31bd] dark:text-[#e293ff]">
                        Qualification #{index + 1}
                      </span>
                      {qualifications.length > 1 && (
                        <button
                          className="flex h-10 w-10 items-center justify-center rounded-full border border-red-500/10 bg-red-500/5 text-red-500 transition hover:bg-red-500/10"
                          disabled={isPending}
                          type="button"
                          onClick={() => removeQualification(q.id)}
                        >
                          <LuTrash2 className="h-4 w-4" />
                        </button>
                      )}
                    </div>

                    {/* Qualification Level */}
                    <div className="space-y-3">
                      <p className="text-xs font-bold uppercase tracking-[0.08em] text-slate-500 dark:text-[#c7bfd2]">
                        Educational Level
                      </p>
                      <AutocompleteField
                        isDisabled={isPending}
                        label="Select level"
                        options={levelOptions}
                        placeholder="Type to search level…"
                        selectedValue={q.levelId}
                        onSelectionChange={(val) =>
                          updateQualification(q.id, { levelId: val })
                        }
                      />
                    </div>

                    {/* Degree */}
                    {q.levelId && degreeOptions.length > 0 && (
                      <div className="space-y-3">
                        <p className="text-xs font-bold uppercase tracking-[0.08em] text-slate-500 dark:text-[#c7bfd2]">
                          Qualification
                        </p>
                        <AutocompleteField
                          isDisabled={isPending}
                          label="Select degree"
                          options={degreeOptions}
                          placeholder="Type to search degree…"
                          selectedValue={q.degreeId}
                          onSelectionChange={(val) =>
                            updateQualification(q.id, { degreeId: val })
                          }
                        />
                      </div>
                    )}

                    {/* Specialization */}
                    {q.degreeId && (
                      <div className="space-y-3">
                        <p className="text-xs font-bold uppercase tracking-[0.08em] text-slate-500 dark:text-[#c7bfd2]">
                          {specializationConfig.label}
                        </p>
                        <AutocompleteField
                          isDisabled={
                            isPending || specializationConfig.isDisabled
                          }
                          label={specializationConfig.label}
                          options={
                            specializationConfig.isDisabled ? [] : specOptions
                          }
                          placeholder={specializationConfig.placeholder}
                          selectedValue={q.specializationId}
                          onSelectionChange={(val) =>
                            updateQualification(q.id, {
                              specializationId: specializationConfig.isDisabled
                                ? ""
                                : val,
                            })
                          }
                        />
                      </div>
                    )}
                  </div>
                </div>
              );
            })}
          </div>

          {/* Actions & Errors */}
          <button
            className="mt-8 flex h-14 w-full items-center justify-center gap-3 rounded-full border border-[#9d31bd] bg-[#9d31bd]/[0.02] text-sm font-bold tracking-[0.08em] text-[#9d31bd] transition hover:bg-[#9d31bd]/5 dark:border-[#ad68cc] dark:bg-[#d98cff]/[0.02] dark:text-[#f2bcff] dark:hover:bg-[#d98cff]/5"
            disabled={isPending}
            type="button"
            onClick={addQualification}
          >
            <LuPlus className="h-4 w-4" />
            <span>Add another qualification</span>
          </button>

          {error && (
            <div className="mt-8 rounded-2xl border border-red-500/20 bg-red-500/10 p-4">
              <p className="text-sm font-medium text-red-600 dark:text-red-300">
                {error}
              </p>
            </div>
          )}

          <OnboardingBottomBar
            backHref="/onboarding/profile"
            isDisabled={isPending}
            isLoading={isPending}
            onNextClick={handleNextClick}
          />
        </motion.div>
      </div>

      <Modal
        backdrop="blur"
        placement="center"
        size="sm"
        classNames={{
          base: [
            "bg-white dark:bg-[#0f0b26]",
            "border border-slate-200 dark:border-[#26204d]",
            "rounded-3xl",
            "shadow-2xl",
            "mx-4",
            "max-w-[420px]",
          ],
          header: [
            "border-b border-slate-100 dark:border-white/5",
            "px-6 py-5",
            "text-slate-900 dark:text-white",
          ],
          body: ["px-6 py-6", "text-slate-900 dark:text-[#f5f2ff]"],
          footer: [
            "border-t border-slate-100 dark:border-white/5",
            "px-6 py-4",
            "pb-4",
            "gap-3",
          ],
          closeButton: [
            "top-4 right-4",
            "hover:bg-slate-100 dark:hover:bg-white/10",
          ],
        }}
        isOpen={isConfirmOpen}
        onOpenChange={setIsConfirmOpen}
      >
        <ModalContent>
          {(onClose) => (
            <>
              <ModalHeader className="flex flex-col gap-1 pr-10">
                <span className="text-xl font-bold tracking-tight">
                  Have you added all your qualifications?
                </span>
              </ModalHeader>

              <ModalBody>
                <p className="text-sm leading-6 text-slate-600 dark:text-[#c5bdd6]">
                  Make sure you’ve added every qualification you have, from
                  Class 10 onwards for best results.
                </p>
              </ModalBody>

              <ModalFooter>
                <Button
                  className="rounded-xl border border-slate-200 bg-transparent font-medium text-slate-950 dark:border-white/10 dark:text-slate-200"
                  isDisabled={isPending}
                  onPress={onClose}
                >
                  Add more
                </Button>

                <Button
                  className="rounded-xl bg-[#9d31bd] font-bold text-white dark:bg-[#e79cff] dark:text-[#120e24]"
                  isLoading={isPending}
                  onPress={handleConfirmContinue}
                >
                  Continue
                </Button>
              </ModalFooter>
            </>
          )}
        </ModalContent>
      </Modal>
    </div>
  );
}
