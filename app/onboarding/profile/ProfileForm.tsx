"use client";

import { useEffect, useState, useTransition } from "react";
import { Input } from "@heroui/input";
import { Skeleton } from "@heroui/skeleton";
import {
  Modal,
  ModalContent,
  ModalHeader,
  ModalBody,
  ModalFooter,
} from "@heroui/modal";
import { Button } from "@heroui/button";
import { motion } from "framer-motion";
import { useRouter } from "next/navigation";

import AutocompleteField from "@/components/heroui/AutocompleteField";
import OnboardingBottomBar from "@/components/onboarding/OnboardingBottomBar";
import { STATES } from "@/lib/constants/states";
import { ActionResult } from "@/types/actions";
import { createClient } from "@/lib/supabase/client";
import { useAuth } from "@/components/auth/AuthProvider";

import { saveProfile } from "./actions";
import { LuCircleCheck, LuSparkles } from "react-icons/lu";

export default function ProfileForm() {
  const router = useRouter();
  const { jobRecsProfileStatus } = useAuth();
  const [error, setError] = useState("");
  const [selectedStateId, setSelectedStateId] = useState("");
  const [nameDefault, setNameDefault] = useState("");
  const [isFetching, setIsFetching] = useState(true);
  const [isPending, startTransition] = useTransition();
  const [showUpgradeModal, setShowUpgradeModal] = useState(false);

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

      const { data: profileData, error: profileError } = await supabase
        .from("profiles")
        .select("name, state_id")
        .eq("id", user.id)
        .maybeSingle();

      if (profileData) {
        if (profileData.name) {
          setNameDefault(profileData.name);
        }
        if (profileData.state_id) {
          setSelectedStateId(profileData.state_id.toString());
        }
      }

      setIsFetching(false);
    }

    loadData();
  }, []);

  // Show the "what's new" modal once, only for legacy users being funneled
  // through this page for the new job-matching feature — not fresh signups.
  useEffect(() => {
    if (jobRecsProfileStatus !== "needs_upgrade") return;

    setShowUpgradeModal(true);
  }, [jobRecsProfileStatus]);

  const stateOptions = STATES.map((s) => ({
    value: s.id.toString(),
    label: s.name,
  }));

  function onSubmit(formData: FormData) {
    const name = formData.get("name")?.toString().trim();

    if (!name) {
      setError("Please enter your full name.");

      return;
    }

    if (!selectedStateId) {
      setError("Please select your domicile state.");

      return;
    }

    setError("");

    startTransition(async () => {
      const result = (await saveProfile(formData)) as ActionResult;

      if (result.error) {
        setError(result.error);

        return;
      }

      window.location.href = "/onboarding/qualification";
    });
  }

  if (isFetching) {
    return (
      <div className="text-slate-900 dark:text-white">
        <div className="mx-auto flex w-full max-w-md md:max-w-2xl flex-col px-4 pb-10 pt-10 md:pt-16">
          <div className="space-y-12">
            <div className="space-y-6">
              <Skeleton className="h-12 w-3/4 rounded-lg bg-slate-200 dark:bg-white/10" />
              <Skeleton className="h-8 w-1/2 rounded-lg bg-slate-200 dark:bg-white/10" />
            </div>
            <div className="space-y-5">
              <Skeleton className="h-4 w-20 rounded bg-slate-200 dark:bg-white/10" />
              <Skeleton className="h-12 w-full rounded bg-slate-200 dark:bg-white/10" />
            </div>
            <Skeleton className="h-12 w-full rounded bg-slate-200 dark:bg-white/10" />
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="text-slate-900 dark:text-white">
      <Modal
        hideCloseButton
        backdrop="opaque"
        isOpen={showUpgradeModal}
        placement="center"
        onOpenChange={setShowUpgradeModal}
      >
        <ModalContent className="mx-4 rounded-2xl">
          {(onClose) => (
            <>
              <ModalHeader className="flex flex-col items-start gap-2 px-7 pt-7 text-left">
                <span className="text-xs font-semibold uppercase tracking-wider text-[#9d31bd] dark:text-[#e79cff]">
                  NE Career Hub 2.0 is Here!
                </span>

                <p className="text-2xl font-bold tracking-tight text-slate-900 dark:text-[#ece9ff]">
                  Find jobs you&apos;re actually eligible for.
                </p>
              </ModalHeader>

              <ModalBody className="px-7">
                <p className="text-sm leading-6 text-slate-600 dark:text-[#c5bdd6]">
                  Add a few details and we&apos;ll find eligible jobs that match
                  your qualifications, age, and experience.
                </p>

                <ul className="mt-4 flex flex-col gap-3">
                  <li className="flex items-start gap-3 text-sm text-slate-600 dark:text-slate-300">
                    <LuCircleCheck className="mt-0.5 h-4 w-4 shrink-0 text-[#9d31bd] dark:text-[#e79cff]" />
                    Only show jobs you qualify for
                  </li>

                  <li className="flex items-start gap-3 text-sm text-slate-600 dark:text-slate-300">
                    <LuCircleCheck className="mt-0.5 h-4 w-4 shrink-0 text-[#9d31bd] dark:text-[#e79cff]" />
                    Get new matching jobs as they&apos;re posted
                  </li>

                  <li className="flex items-start gap-3 text-sm text-slate-600 dark:text-slate-300">
                    <LuCircleCheck className="mt-0.5 h-4 w-4 shrink-0 text-[#9d31bd] dark:text-[#e79cff]" />
                    Takes about 2 minutes to set up
                  </li>
                </ul>
              </ModalBody>

              <ModalFooter className="flex flex-col gap-2 px-7 pb-7">
                <Button
                  className="w-full rounded-xl font-semibold"
                  color="primary"
                  onPress={onClose}
                >
                  Get Eligible Jobs
                </Button>

                <Button
                  className="w-full font-medium text-slate-500 dark:text-[#c5bdd6]"
                  variant="light"
                  onPress={() => router.push("/")}
                >
                  Browse all jobs instead
                </Button>
              </ModalFooter>
            </>
          )}
        </ModalContent>
      </Modal>

      <div className="mx-auto flex w-full max-w-md md:max-w-2xl flex-col px-4 pb-10 pt-10 md:pt-16">
        {/* Hero */}
        <motion.div
          animate={{ opacity: 1, y: 0 }}
          className="space-y-8"
          initial={{ opacity: 0, y: 15 }}
          transition={{ duration: 0.4, ease: "easeOut" }}
        >
          <div className="space-y-6">
            <h1 className="text-4xl md:text-5xl font-black leading-[1.2] tracking-[-0.05em] text-slate-900 dark:text-[#ece9ff]">
              Let&apos;s start with
              <br />
              the{" "}
              <span className="bg-gradient-to-r from-[#9d31bd] to-[#d98cff] dark:from-[#d98cff] dark:to-[#f0a3ff] bg-clip-text text-transparent">
                basics.
              </span>
            </h1>

            <p className="max-w-[320px] md:max-w-md text-sm md:text-base text-slate-600 dark:text-[#c5bdd6]">
              Your journey begins with identity. Tell us who you are and where
              you&apos;re building your future.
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
          <form action={onSubmit} className="space-y-14" id="profile-form">
            {/* Name */}
            <div className="space-y-5">
              <p className="text-xs font-bold uppercase tracking-[0.08em] text-slate-500 dark:text-[#c7bfd2]">
                Full Name
              </p>
              <Input
                classNames={{
                  base: "w-full",
                  mainWrapper: "w-full",
                  inputWrapper:
                    "!bg-transparent shadow-none border-0 border-b border-slate-300 dark:border-[#5d516e] rounded-none px-0 data-[hover=true]:bg-transparent group-data-[focus=true]:bg-transparent group-data-[focus=true]:border-[#9d31bd] dark:group-data-[focus=true]:border-[#d98cff]",
                  input:
                    "text-sm md:text-base text-slate-950 dark:text-[#f5f2ff] placeholder:text-slate-400 dark:placeholder:text-[#7c7392]",
                }}
                defaultValue={nameDefault}
                disabled={isPending}
                name="name"
                placeholder="Enter your full name"
                variant="flat"
              />
            </div>

            {/* State */}
            <div className="space-y-5">
              <p className="text-xs font-bold uppercase tracking-[0.08em] text-slate-500 dark:text-[#c7bfd2]">
                Your State
              </p>
              <AutocompleteField
                isDisabled={isPending}
                label="Select state"
                options={stateOptions}
                placeholder="Type to search your state…"
                selectedValue={selectedStateId}
                onSelectionChange={setSelectedStateId}
              />
              <input name="state_id" type="hidden" value={selectedStateId} />
            </div>

            {/* Error Banner */}
            {error && (
              <div className="rounded-2xl border border-red-500/20 bg-red-500/10 p-4">
                <p className="text-sm font-medium text-red-600 dark:text-red-300">
                  {error}
                </p>
              </div>
            )}
          </form>
        </motion.div>

        <OnboardingBottomBar
          isCentered
          isSubmit
          formId="profile-form"
          isDisabled={isPending}
          isLoading={isPending}
          nextHref="/onboarding/qualification"
          nextText="Continue"
          onNextClick={() => {}}
        />
      </div>
    </div>
  );
}
