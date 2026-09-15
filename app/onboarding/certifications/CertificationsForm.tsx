/* eslint-disable @next/next/no-html-link-for-pages */
"use client";

import type { CertificationOption } from "@/types/onboarding";

import { useEffect, useState, useTransition } from "react";
import { Skeleton } from "@heroui/skeleton";
import { motion } from "framer-motion";

import OnboardingBottomBar from "@/components/onboarding/OnboardingBottomBar";
import { createClient } from "@/lib/supabase/client";

import { saveCertifications } from "./actions";

export default function CertificationsForm() {
  const [certifications, setCertifications] = useState<CertificationOption[]>(
    [],
  );
  const [selectedCertificationIds, setSelectedCertificationIds] = useState<
    number[]
  >([]);
  const [error, setError] = useState("");
  const [isFetching, setIsFetching] = useState(true);
  const [isPending, startTransition] = useTransition();

  useEffect(() => {
    async function loadData() {
      console.log(
        "Client-side: [loadData] Fetching user profile and certification master list from Supabase...",
      );
      const supabase = createClient();

      const {
        data: { user },
        error: userError,
      } = await supabase.auth.getUser();

      if (userError || !user) {
        console.error(
          "Client-side: [loadData] Auth error or user session missing:",
          userError,
        );
        setIsFetching(false);

        return;
      }

      console.log(
        "Client-side: [loadData] User session verified for ID:",
        user.id,
      );

      const [
        { data: certData, error: certError },
        { data: profileData, error: profileError },
      ] = await Promise.all([
        supabase
          .from("master_certifications")
          .select("id, name")
          .order("id", { ascending: true }),

        supabase
          .from("profiles")
          .select("certification_ids")
          .eq("id", user.id)
          .maybeSingle(),
      ]);

      if (certError) {
        console.error(
          "Client-side: [loadData] Failed to fetch master certifications:",
          certError.message,
        );
      } else if (certData) {
        console.log(
          "Client-side: [loadData] Master certifications loaded successfully:",
          certData,
        );
        setCertifications(certData);
      }

      if (profileError) {
        console.error(
          "Client-side: [loadData] Failed to fetch profile details:",
          profileError.message,
        );
      } else if (profileData) {
        console.log(
          "Client-side: [loadData] User profile details loaded successfully:",
          profileData,
        );
        if (profileData.certification_ids) {
          console.log(
            "Client-side: [loadData] Prefilling selected certification IDs:",
            profileData.certification_ids,
          );
          setSelectedCertificationIds(profileData.certification_ids);
        }
      }

      setIsFetching(false);
    }

    loadData();
  }, []);

  function toggleCertification(id: number) {
    console.log("Client-side: User clicked to toggle certification ID:", id);
    setSelectedCertificationIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id],
    );
  }

  function handleContinue() {
    console.log(
      "Client-side: [handleContinue] Saving selected certification IDs:",
      selectedCertificationIds,
    );
    setError("");

    startTransition(async () => {
      const result = await saveCertifications(selectedCertificationIds);

      if (result.error) {
        console.error(
          "Client-side: [handleContinue] Server action returned error:",
          result.error,
        );
        setError(result.error);

        return;
      }

      console.log(
        "Client-side: [handleContinue] Certifications saved successfully! Navigating to preferences onboarding step...",
      );
      window.location.href = "/onboarding/preferences";
    });
  }

  if (isFetching) {
    return (
      <div className="text-slate-900 dark:text-white">
        <div className="mx-auto flex w-full max-w-md md:max-w-4xl flex-col px-5 pb-24 md:pb-16 pt-10 md:pt-16">
          <div className="space-y-12">
            {/* Hero Skeleton */}
            <div className="space-y-5 text-center">
              <Skeleton className="mx-auto h-12 w-3/4 rounded-lg bg-slate-200 dark:bg-white/10" />
              <Skeleton className="mx-auto h-5 w-1/2 rounded-lg bg-slate-200 dark:bg-white/10" />
              <Skeleton className="mx-auto h-5 w-1/2 rounded-lg bg-slate-200 dark:bg-white/10" />
            </div>

            {/* Certifications Grid Skeleton */}
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4">
              {Array.from({ length: 12 }).map((_, i) => (
                <Skeleton
                  key={i}
                  className="h-14 w-full rounded-full bg-slate-200 dark:bg-white/10"
                />
              ))}
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="text-slate-900 dark:text-white">
      <div className="mx-auto flex w-full max-w-md md:max-w-4xl flex-col">
        {/* Content */}
        <div className="flex-1 px-5 pb-24 md:pb-16 pt-10 md:pt-16">
          <div className="space-y-12">
            {/* Hero */}
            <motion.div
              animate={{ opacity: 1, y: 0 }}
              className="space-y-5 text-center"
              initial={{ opacity: 0, y: 15 }}
              transition={{ duration: 0.4, ease: "easeOut" }}
            >
              <h1 className="text-4xl md:text-5xl font-black leading-[1] tracking-[-0.05em] text-slate-900 dark:text-[#ece9ff]">
                Any extra
                <br />
                certifications?
              </h1>

              <p className="mx-auto max-w-[320px] text-sm leading-9 text-slate-600 dark:text-[#c3b8d2] md:max-w-xl md:text-base">
                These unlock jobs with specific skill requirements.
              </p>
            </motion.div>

            {/* Certifications Grid wrapper */}
            <motion.div
              animate={{ opacity: 1, y: 0 }}
              className="space-y-8"
              initial={{ opacity: 0, y: 20 }}
              transition={{ duration: 0.4, delay: 0.15, ease: "easeOut" }}
            >
              <div className="max-h-[420px] md:max-h-[600px] overflow-y-auto pr-1">
                <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4">
                  {certifications.map((cert) => {
                    const isSelected = selectedCertificationIds.includes(
                      cert.id,
                    );

                    return (
                      <button
                        key={cert.id}
                        className={`
                          flex h-14 items-center justify-center
                          rounded-full border
                          px-4 text-center text-sm font-medium md:text-base
                          transition
                          ${
                            isSelected
                              ? "border-[#9d31bd] bg-[#9d31bd]/10 text-[#9d31bd] dark:border-[#e79cff] dark:bg-[#e79cff]/10 dark:text-[#f3c0ff]"
                              : "border-slate-200 bg-slate-50 text-slate-700 dark:border-white/10 dark:bg-white/[0.03] dark:text-[#ece9ff]"
                          }
                        `}
                        disabled={isPending}
                        type="button"
                        onClick={() => toggleCertification(cert.id)}
                      >
                        <span className="truncate" title={cert.name}>
                          {cert.name}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>

              <p className="mx-auto cursor-pointer text-center text-sm leading-9 text-slate-600 underline dark:text-[#c3b8d2] md:text-base">
                <a href="/onboarding/preferences">Skip</a>
              </p>
            </motion.div>
          </div>
        </div>

        {/* Error Banner */}
        {error && (
          <div className="mx-6 mt-2 rounded-2xl border border-red-500/20 bg-red-500/10 p-4 md:mx-auto md:w-full md:max-w-4xl">
            <p className="text-sm font-medium text-red-600 dark:text-red-300 md:text-base">
              {error}
            </p>
          </div>
        )}

        {/* Bottom Controls */}
        <OnboardingBottomBar
          backHref="/onboarding/identity"
          isDisabled={isPending}
          isLoading={isPending}
          onNextClick={handleContinue}
        />
      </div>
    </div>
  );
}
