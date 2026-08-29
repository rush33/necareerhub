"use client";

import { useEffect, useMemo, useRef, useState, useTransition } from "react";
import { useRouter } from "next/navigation";
import clsx from "clsx";
import { Input } from "@heroui/input";
import { Skeleton } from "@heroui/skeleton";
import { motion } from "framer-motion";

import OnboardingBottomBar from "@/components/onboarding/OnboardingBottomBar";
import { createClient } from "@/lib/supabase/client";

import { saveIdentity } from "./actions";

type CategoryOption = {
  id: number;
  name: string;
};

type DobState = {
  dd: string;
  mm: string;
  yyyy: string;
};

const DOB_INPUT_CLASSNAMES = {
  inputWrapper:
    "!bg-transparent shadow-none border-0 border-b border-slate-300 dark:border-[#5f6070] rounded-none px-0 h-14 min-h-14",
  input:
    "text-2xl font-black tracking-[-0.05em] text-slate-800 dark:text-[#f5f2ff] placeholder:text-slate-400 dark:placeholder:text-[#8f95a8] text-center",
};

const MONTHS = [
  "January",
  "February",
  "March",
  "April",
  "May",
  "June",
  "July",
  "August",
  "September",
  "October",
  "November",
  "December",
];

function sanitizeNumeric(value: string) {
  return value.replace(/\D/g, "");
}

function isValidDate(dd: number, mm: number, yyyy: number) {
  const currentYear = new Date().getFullYear();

  const minYear = currentYear - 75;
  const maxYear = currentYear - 18;

  if (yyyy < minYear || yyyy > maxYear) return false;
  if (mm < 1 || mm > 12) return false;
  if (dd < 1 || dd > 31) return false;

  const date = new Date(yyyy, mm - 1, dd);

  return (
    date.getFullYear() === yyyy &&
    date.getMonth() === mm - 1 &&
    date.getDate() === dd
  );
}

export default function IdentityForm() {
  const router = useRouter();

  const [error, setError] = useState("");

  const [categories, setCategories] = useState<CategoryOption[]>([]);

  const [selectedCategoryId, setSelectedCategoryId] = useState<number | null>(
    null,
  );

  const [dob, setDob] = useState<DobState>({
    dd: "",
    mm: "",
    yyyy: "",
  });

  const ddRef = useRef<HTMLInputElement>(null);
  const mmRef = useRef<HTMLInputElement>(null);
  const yyyyRef = useRef<HTMLInputElement>(null);

  const [isFetching, setIsFetching] = useState(true);

  const [isPending, startTransition] = useTransition();

  useEffect(() => {
    let mounted = true;

    async function loadData() {
      try {
        const supabase = createClient();

        const {
          data: { user },
          error: userError,
        } = await supabase.auth.getUser();

        if (userError || !user) {
          if (mounted) {
            setIsFetching(false);
          }

          return;
        }

        const [
          { data: categoryData, error: categoryError },
          { data: profileData, error: profileError },
        ] = await Promise.all([
          supabase
            .from("master_category_reservations")
            .select("id, name")
            .order("id", { ascending: true }),

          supabase
            .from("profiles")
            .select("category_id, date_of_birth")
            .eq("id", user.id)
            .maybeSingle(),
        ]);

        if (categoryError) {
          console.error(categoryError);
        }

        if (profileError) {
          console.error(profileError);
        }

        if (!mounted) return;

        if (categoryData) {
          setCategories(categoryData);
        }

        if (profileData?.category_id != null) {
          setSelectedCategoryId(profileData.category_id);
        }

        if (profileData?.date_of_birth) {
          const dateOnly = profileData.date_of_birth.split("T")[0];

          const [yyyy, mm, dd] = dateOnly.split("-");

          if (yyyy && mm && dd) {
            setDob({
              dd,
              mm,
              yyyy,
            });
          }
        }
      } catch (err) {
        console.error(err);

        if (mounted) {
          setError("Failed to load profile data.");
        }
      } finally {
        if (mounted) {
          setIsFetching(false);
        }
      }
    }

    loadData();

    return () => {
      mounted = false;
    };
  }, []);

  const dobValidation = useMemo(() => {
    const { dd, mm, yyyy } = dob;

    if (!dd && !mm && !yyyy) {
      return {
        isComplete: false,
        isValid: false,
        preview: "",
      };
    }

    if (dd.length !== 2 || mm.length !== 2 || yyyy.length !== 4) {
      return {
        isComplete: false,
        isValid: false,
        preview: "",
      };
    }

    const d = Number(dd);
    const m = Number(mm);
    const y = Number(yyyy);

    const valid = isValidDate(d, m, y);

    if (!valid) {
      return {
        isComplete: true,
        isValid: false,
        preview: "Invalid Date",
      };
    }

    return {
      isComplete: true,
      isValid: true,
      preview: `${d} ${MONTHS[m - 1]} ${y}`,
    };
  }, [dob]);

  const hasStartedDob =
    dob.dd.length > 0 || dob.mm.length > 0 || dob.yyyy.length > 0;

  const isIncompleteDob = hasStartedDob && !dobValidation.isComplete;

  function updateDobField(
    field: keyof DobState,
    value: string,
    maxLength: number,
  ) {
    const sanitized = sanitizeNumeric(value).slice(0, maxLength);

    setDob((prev) => ({
      ...prev,
      [field]: sanitized,
    }));

    setError("");
  }

  function handleDdChange(e: React.ChangeEvent<HTMLInputElement>) {
    const val = sanitizeNumeric(e.target.value).slice(0, 2);

    if (val && Number(val) > 31) return;

    updateDobField("dd", val, 2);

    if (val.length === 2) {
      mmRef.current?.focus();
    }
  }

  function handleMmChange(e: React.ChangeEvent<HTMLInputElement>) {
    const val = sanitizeNumeric(e.target.value).slice(0, 2);

    if (val && Number(val) > 12) return;

    updateDobField("mm", val, 2);

    if (val.length === 2) {
      yyyyRef.current?.focus();
    }
  }

  function handleYyyyChange(e: React.ChangeEvent<HTMLInputElement>) {
    updateDobField("yyyy", e.target.value, 4);
  }

  function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();

    if (selectedCategoryId == null) {
      setError("Please select a category.");

      return;
    }

    if (!dobValidation.isValid) {
      setError("Please enter a valid Date of Birth.");

      return;
    }

    const formattedDob = `${dob.yyyy}-${dob.mm.padStart(2, "0")}-${dob.dd.padStart(2, "0")}`;

    setError("");

    startTransition(async () => {
      const result = await saveIdentity(selectedCategoryId, formattedDob);

      if (result.error) {
        setError(result.error);

        return;
      }

      router.push("/onboarding/certifications");
    });
  }

  if (isFetching) {
    return (
      <div className="text-slate-900 dark:text-white">
        <div className="mx-auto flex w-full max-w-md md:max-w-2xl flex-col px-4 pb-10 pt-10 md:pt-16">
          <div className="space-y-8">
            <div className="space-y-6">
              <Skeleton className="h-12 w-3/4 rounded-lg bg-slate-200 dark:bg-white/10" />
              <Skeleton className="h-5 w-full rounded-lg bg-slate-200 dark:bg-white/10" />
              <Skeleton className="h-5 w-full rounded-lg bg-slate-200 dark:bg-white/10" />
            </div>
          </div>
          <div className="mt-12 md:mt-16 flex-1 space-y-14">
            <div className="space-y-5">
              <Skeleton className="h-4 w-20 rounded bg-slate-200 dark:bg-white/10" />
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
                {Array.from({ length: 6 }).map((_, i) => (
                  <Skeleton
                    key={i}
                    className="h-12 w-full rounded-full bg-slate-200 dark:bg-white/10"
                  />
                ))}
              </div>
            </div>
            <div className="space-y-5">
              <Skeleton className="h-4 w-32 rounded bg-slate-200 dark:bg-white/10" />
              <div className="grid grid-cols-3 gap-8">
                {[0, 1, 2].map((i) => (
                  <Skeleton
                    key={i}
                    className="h-14 w-full rounded bg-slate-200 dark:bg-white/10"
                  />
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="text-slate-900 dark:text-white">
      <div className="mx-auto flex w-full max-w-xl flex-col px-5 pb-10 pt-10 md:px-6 md:pt-16">
        {/* Hero */}
        <motion.div
          animate={{ opacity: 1, y: 0 }}
          className="space-y-6"
          initial={{ opacity: 0, y: 15 }}
          transition={{ duration: 0.4, ease: "easeOut" }}
        >
          <h1 className="text-4xl font-black leading-[0.95] tracking-[-0.05em] text-slate-900 dark:text-[#ece9ff] md:text-5xl">
            Let&apos;s make sure you{" "}
            <span className="text-[#9d31bd] dark:text-[#e79cff]">
              don&apos;t
            </span>{" "}
            miss out.
          </h1>

          <p className="max-w-md text-lg leading-8 text-slate-600 dark:text-[#c5bdd6]">
            This helps us unlock reserved vacancies and age-relaxed jobs for
            you.
          </p>
        </motion.div>

        {/* Form */}
        <motion.div
          animate={{ opacity: 1, y: 0 }}
          className="mt-10"
          initial={{ opacity: 0, y: 20 }}
          transition={{ duration: 0.4, delay: 0.15, ease: "easeOut" }}
        >
          <form className="space-y-12" onSubmit={onSubmit}>
            {/* Category */}
            <div className="space-y-5">
              <p className="text-xs font-bold uppercase tracking-[0.08em] text-slate-500 dark:text-[#c7bfd2]">
                Category
              </p>

              <div className="grid grid-cols-2 gap-4 sm:grid-cols-3">
                {categories.map((cat) => {
                  const isSelected = selectedCategoryId === cat.id;

                  return (
                    <button
                      key={cat.id}
                      className={clsx(
                        "flex h-12 items-center justify-center rounded-full border text-base font-medium transition",
                        isSelected
                          ? "border-[#9d31bd] bg-[#9d31bd]/10 text-[#9d31bd] dark:border-[#e79cff] dark:bg-[#e79cff]/10 dark:text-[#f3c0ff]"
                          : "border-slate-200 bg-slate-50 text-slate-700 dark:border-white/10 dark:bg-white/[0.03] dark:text-[#e8e2f1]",
                      )}
                      disabled={isPending}
                      type="button"
                      onClick={() => {
                        setSelectedCategoryId(cat.id);

                        setError("");
                      }}
                    >
                      {cat.name}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* DOB */}
            <div className="space-y-5">
              <p className="text-xs font-bold uppercase tracking-[0.08em] text-slate-500 dark:text-[#c7bfd2]">
                Date of Birth
              </p>

              <div className="grid grid-cols-3 gap-6">
                <Input
                  ref={ddRef}
                  classNames={DOB_INPUT_CLASSNAMES}
                  disabled={isPending}
                  maxLength={2}
                  placeholder="DD"
                  type="text"
                  value={dob.dd}
                  variant="flat"
                  onChange={handleDdChange}
                />

                <Input
                  ref={mmRef}
                  classNames={DOB_INPUT_CLASSNAMES}
                  disabled={isPending}
                  maxLength={2}
                  placeholder="MM"
                  type="text"
                  value={dob.mm}
                  variant="flat"
                  onChange={handleMmChange}
                />

                <Input
                  ref={yyyyRef}
                  classNames={DOB_INPUT_CLASSNAMES}
                  disabled={isPending}
                  maxLength={4}
                  placeholder="YYYY"
                  type="text"
                  value={dob.yyyy}
                  variant="flat"
                  onChange={handleYyyyChange}
                />
              </div>

              {/* Preview */}
              {isIncompleteDob ? (
                <div className="flex justify-center pt-3">
                  <span
                    className="
        rounded-full border border-slate-200
        bg-slate-100/70 px-5 py-2
        text-sm font-medium text-slate-500
        dark:border-white/10 dark:bg-white/[0.03]
        dark:text-[#9ca3af]
      "
                  >
                    Enter date in DD-MM-YYYY format
                  </span>
                </div>
              ) : (
                dobValidation.preview && (
                  <div className="flex justify-center pt-3">
                    <span
                      className={clsx(
                        "rounded-full border px-5 py-2 text-sm font-semibold tracking-wide transition",
                        dobValidation.isValid
                          ? "border-[#9d31bd]/20 bg-[#9d31bd]/10 text-[#9d31bd] dark:text-[#f3baff]"
                          : "border-red-500/20 bg-red-500/10 text-red-600 dark:text-red-400",
                      )}
                    >
                      {dobValidation.isValid
                        ? `📅 Confirm Date: ${dobValidation.preview}`
                        : "⚠️ Invalid Date of Birth"}
                    </span>
                  </div>
                )
              )}
            </div>

            {/* Error */}
            {error && (
              <div className="rounded-2xl border border-red-500/20 bg-red-500/10 p-4">
                <p className="text-sm font-medium text-red-600 dark:text-red-300">
                  {error}
                </p>
              </div>
            )}

            {/* Bottom Navigation */}
            <OnboardingBottomBar
              isSubmit
              backHref="/onboarding/qualification"
              isDisabled={
                isPending ||
                selectedCategoryId == null ||
                !dobValidation.isValid
              }
              isLoading={isPending}
            />
          </form>
        </motion.div>
      </div>
    </div>
  );
}
