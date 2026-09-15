"use client";

import type { SectorOption } from "@/types/onboarding";

import { useEffect, useState, useTransition } from "react";
import { Skeleton } from "@heroui/skeleton";
import {
  LuBriefcase,
  LuCpu,
  LuGraduationCap,
  LuPalette,
  LuTractor,
  LuFlag,
  LuHeartPulse,
  LuCog,
  LuBuilding,
  LuShield,
  LuClipboard,
  LuScale,
  LuMail,
  LuTrophy,
} from "react-icons/lu";
import { motion } from "framer-motion";

import OnboardingBottomBar from "@/components/onboarding/OnboardingBottomBar";
import { createClient } from "@/lib/supabase/client";

import { savePreferences } from "./actions";

const CATEGORY_ICONS: Record<
  string,
  React.ComponentType<{ className?: string }>
> = {
  banking: LuBuilding,
  railway: LuTractor,
  psu: LuBuilding,
  engineering: LuCog,
  police: LuShield,
  defence: LuShield,
  clerical: LuClipboard,
  administrative: LuBriefcase,
  upsc_ssc: LuClipboard,
  teaching: LuGraduationCap,
  judiciary: LuScale,
  non_technical: LuBriefcase,
  research: LuCpu,
  postal: LuMail,
  healthcare: LuHeartPulse,
  sports: LuTrophy,
  technology: LuCpu,
  agriculture: LuTractor,
  public_admin: LuBriefcase,
  creative: LuPalette,
  tourism: LuFlag,
};

export default function PreferencesForm() {
  const [sectors, setSectors] = useState<SectorOption[]>([]);
  const [selectedSectorIds, setSelectedSectorIds] = useState<number[]>([]);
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
        { data: sectorData, error: sectorError },
        { data: prefData, error: prefError },
      ] = await Promise.all([
        supabase
          .from("master_sectors")
          .select("id, legacy_key, name")
          .order("id", { ascending: true }),

        supabase
          .from("user_preferences")
          .select("preferred_sector_ids")
          .eq("user_id", user.id)
          .maybeSingle(),
      ]);

      if (sectorData) {
        setSectors(sectorData);
      }

      if (prefData && prefData.preferred_sector_ids) {
        setSelectedSectorIds(prefData.preferred_sector_ids);
      }

      setIsFetching(false);
    }

    loadData();
  }, []);

  type PrevFunction = (prev: number[]) => number[];

  function toggleSector(id: number) {
    setSelectedSectorIds((prev) => {
      if (prev.includes(id)) {
        setError("");

        return prev.filter((item) => item !== id);
      }
      if (prev.length >= 3) {
        setError("You can select up to 3 sectors.");

        return prev;
      }
      setError("");

      return [...prev, id];
    });
  }

  function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();

    if (selectedSectorIds.length === 0) {
      setError("Please select at least one job category.");

      return;
    }

    setError("");

    startTransition(async () => {
      const result = await savePreferences(selectedSectorIds);

      if (result.error) {
        setError(result.error);

        return;
      }

      window.location.href = "/onboarding/experience";
    });
  }

  if (isFetching) {
    return (
      <div className="text-slate-900 dark:text-white">
        <div className="mx-auto flex w-full max-w-md md:max-w-4xl flex-col px-5 pb-24 md:pb-16 pt-10 md:pt-16">
          <div className="space-y-12">
            {/* Hero Skeleton */}
            <div className="space-y-5 md:text-center">
              <Skeleton className="mx-auto h-12 w-3/4 rounded-lg bg-slate-200 dark:bg-white/10" />
              <Skeleton className="mx-auto h-6 w-1/2 rounded-lg bg-slate-200 dark:bg-white/10" />
            </div>

            {/* Categories Grid Skeleton */}
            <div className="max-h-[380px] md:max-h-[500px] overflow-y-auto pr-1">
              <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4 md:gap-6">
                {Array.from({ length: 16 }).map((_, i) => (
                  <Skeleton
                    key={i}
                    className="h-24 w-full rounded-[2rem] bg-slate-200 dark:bg-white/10"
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
      <div className="mx-auto flex w-full max-w-md md:max-w-4xl flex-col">
        {/* Content */}
        <div className="flex-1 px-5 pb-24 md:pb-16 pt-10 md:pt-16">
          <form className="space-y-12" onSubmit={onSubmit}>
            {/* Hero */}
            <motion.div
              animate={{ opacity: 1, y: 0 }}
              className="space-y-5 md:text-center"
              initial={{ opacity: 0, y: 15 }}
              transition={{ duration: 0.4, ease: "easeOut" }}
            >
              <h1 className="text-4xl md:text-5xl font-black leading-[1] tracking-[-0.05em] text-slate-900 dark:text-[#ece9ff]">
                What kind of job
                <br />
                are you going for?
              </h1>

              <p className="mx-auto max-w-[320px] text-sm leading-9 text-slate-600 dark:text-[#c3b8d2] md:max-w-xl md:text-base">
                We&apos;ll show you jobs that match. Pick your top sectors.
              </p>
            </motion.div>
            {/* Categories */}
            <motion.div
              animate={{ opacity: 1, y: 0 }}
              className="max-h-[480px] overflow-y-auto pr-2 md:max-h-[560px]"
              initial={{ opacity: 0, y: 20 }}
              transition={{ duration: 0.4, delay: 0.15, ease: "easeOut" }}
            >
              <div
                className="
      grid grid-cols-2 gap-4
      sm:grid-cols-3
      md:grid-cols-4
      md:gap-5
    "
              >
                {sectors.map((sector) => {
                  const isSelected = selectedSectorIds.includes(sector.id);

                  const Icon = CATEGORY_ICONS[sector.legacy_key] ?? LuBriefcase;

                  return (
                    <motion.button
                      key={sector.id}
                      className={`
            flex min-h-[120px] flex-col
            rounded-[1.75rem] border p-5
            text-left transition
            ${
              isSelected
                ? "border-[#e8a5f6] bg-[#e8a5f6] text-[#5a1165]"
                : "border-slate-200 bg-slate-50 text-[#9d31bd] dark:border-white/10 dark:bg-white/[0.03] dark:text-[#f0aefb]"
            }
          `}
                      disabled={isPending}
                      type="button"
                      whileHover={{ scale: 1.02 }}
                      whileTap={{ scale: 0.98 }}
                      onClick={() => toggleSector(sector.id)}
                    >
                      <Icon className="h-6 w-6 shrink-0" />

                      <div className="flex-1" />

                      <span
                        className="
              line-clamp-2
              text-sm font-bold uppercase
              leading-5 tracking-[0.14em] md:text-base
              break-words
            "
                        title={sector.name}
                      >
                        {sector.name}
                      </span>
                    </motion.button>
                  );
                })}
              </div>
            </motion.div>
            {/* Error Banner */}
            {error && (
              <div className="rounded-2xl border border-red-500/20 bg-red-500/10 p-4">
                <p className="text-sm font-medium text-red-600 dark:text-red-300 md:text-base">
                  {error}
                </p>
              </div>
            )}

            {/* Bottom Controls */}
            <OnboardingBottomBar
              isSubmit
              backHref="/onboarding/certifications"
              isDisabled={isPending || selectedSectorIds.length === 0}
              isLoading={isPending}
            />
          </form>
        </div>
      </div>
    </div>
  );
}
