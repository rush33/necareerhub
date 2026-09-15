"use client";

import { useEffect, useState, useTransition } from "react";
import { Input } from "@heroui/input";
import { Skeleton } from "@heroui/skeleton";
import { useRouter } from "next/navigation";
import { motion } from "framer-motion";
import { Checkbox } from "@heroui/checkbox";

import OnboardingBottomBar from "@/components/onboarding/OnboardingBottomBar";
import { createClient } from "@/lib/supabase/client";

import { saveContact } from "./actions";

export default function ContactForm() {
  const router = useRouter();
  const [phone, setPhone] = useState("");
  const [error, setError] = useState("");
  const [hasAgreedToTerms, setHasAgreedToTerms] = useState(false);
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

      const { data: profileData, error: profileError } = await supabase
        .from("profiles")
        .select("phone_number, agreed_to_terms")
        .eq("id", user.id)
        .maybeSingle();

      if (profileData && profileData.phone_number) {
        setPhone(profileData.phone_number);
      }
      if (profileData && profileData.agreed_to_terms) {
        setHasAgreedToTerms(profileData.agreed_to_terms);
      }

      setIsFetching(false);
    }

    loadData();
  }, []);

  const handlePhoneChange = (value: string) => {
    // Only allow numbers
    const clean = value.replace(/\D/g, "");

    setPhone(clean);
    setError("");
  };

  function handleContinue() {
    if (phone.length !== 10 || !isValidIndianPhoneNumber(phone)) {
      setError("Please enter a valid 10-digit WhatsApp number.");

      return;
    }

    setError("");

    startTransition(async () => {
      const result = await saveContact(phone, hasAgreedToTerms);

      if (result.error) {
        setError(result.error);

        return;
      }

      const supabaseClient = createClient();

      const { error: refreshError } =
        await supabaseClient.auth.refreshSession();

      if (refreshError) {
        setError("Your info was saved. Please tap Continue again.");

        return;
      }

      window.location.href = "/onboarding/finish";
    });
  }

  function isValidIndianPhoneNumber(number: string) {
    const regex = /^[6-9]\d{9}$/;

    return regex.test(number);
  }

  if (isFetching) {
    return (
      <div className="text-slate-900 dark:text-white">
        <div className="mx-auto flex w-full max-w-md md:max-w-2xl flex-col px-5 pb-24 md:pb-16 pt-12 md:pt-16">
          <div className="space-y-16">
            {/* Hero Skeleton */}
            <div className="space-y-6 md:text-center">
              <Skeleton className="mx-auto h-12 w-3/4 rounded-lg bg-slate-200 dark:bg-white/10" />
              <Skeleton className="mx-auto h-6 w-1/2 rounded-lg bg-slate-200 dark:bg-white/10" />
            </div>

            {/* Input Skeleton */}
            <div className="space-y-5 md:max-w-md md:mx-auto w-full">
              <Skeleton className="h-4 w-32 rounded bg-slate-200 dark:bg-white/10" />
              <div className="flex items-end gap-4 border-b border-slate-200 dark:border-white/10 pb-5">
                <Skeleton className="h-8 w-12 rounded bg-slate-200 dark:bg-white/10" />
                <Skeleton className="h-10 flex-1 rounded bg-slate-200 dark:bg-white/10" />
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="text-slate-900 dark:text-white">
      <div className="mx-auto flex w-full max-w-md md:max-w-2xl flex-col">
        {/* Content */}
        <div className="flex-1 px-5 pb-24 md:pb-16 pt-12 md:pt-16">
          <div className="space-y-16">
            {/* Hero */}
            <motion.div
              animate={{ opacity: 1, y: 0 }}
              className="space-y-6 md:text-center"
              initial={{ opacity: 0, y: 15 }}
              transition={{ duration: 0.4, ease: "easeOut" }}
            >
              <h1 className="text-4xl md:text-5xl font-black leading-[1.1] tracking-[-0.05em] text-slate-900 dark:text-[#ece9ff]">
                Get alerts on
                <br />
                WhatsApp.
              </h1>

              <p className="mx-auto text-sm  text-slate-600 dark:text-[#c3b8d2] md:max-w-xl md:text-base">
                We&apos;ll message you the moment your admit card drops, a
                result is out, or a matched job is posted. No spam — only what
                matters.
              </p>
            </motion.div>

            {/* Phone Input */}
            <motion.div
              animate={{ opacity: 1, y: 0 }}
              className="space-y-5 md:max-w-md md:mx-auto w-full"
              initial={{ opacity: 0, y: 20 }}
              transition={{ duration: 0.4, delay: 0.15, ease: "easeOut" }}
            >
              <p className="text-[10px] md:text-xs font-bold uppercase tracking-[0.22em] text-[#9d31bd] dark:text-[#e4a7ff]">
                WhatsApp Number
              </p>

              <div className="flex items-end gap-4 border-b border-slate-300 dark:border-[#6f5b79] pb-5">
                <span className="pb-1 text-xl md:text-2xl text-slate-500 dark:text-[#d5c6de] select-none">
                  +91
                </span>

                <Input
                  classNames={{
                    base: "flex-1",
                    mainWrapper: "flex-1",
                    inputWrapper:
                      "!bg-transparent shadow-none border-0 px-0 h-auto min-h-0",
                    input:
                      "text-3xl md:text-4xl font-black tracking-[-0.05em] text-slate-900 dark:text-[#f2efff] placeholder:text-slate-300 dark:placeholder:text-[#6f5b79]/60",
                  }}
                  disabled={isPending}
                  inputMode="numeric"
                  maxLength={10}
                  placeholder="98765 43210"
                  type="tel"
                  value={phone}
                  variant="flat"
                  onValueChange={handlePhoneChange}
                />
              </div>
            </motion.div>
          </div>
        </div>

        {/* Error Banner */}
        {error && (
          <div className="mx-6 mt-2 rounded-2xl border border-red-500/20 bg-red-500/10 p-4 md:mx-auto md:w-full md:max-w-2xl">
            <p className="text-sm font-medium text-red-600 dark:text-red-300 md:text-base">
              {error}
            </p>
          </div>
        )}

        <div className="mx-4 md:mx-auto md:w-full md:max-w-2xl">
          <Checkbox
            classNames={{
              label: "text-xs md:text-base",
            }}
            isSelected={hasAgreedToTerms}
            onValueChange={setHasAgreedToTerms}
          >
            I agree to receive alerts and occasional marketing
          </Checkbox>
        </div>

        {/* Reusable Bottom Bar */}
        <OnboardingBottomBar
          isDisabled={isPending || phone.length < 10}
          isLoading={isPending}
          nextText="Finish"
          onBackClick={() => router.back()}
          onNextClick={handleContinue}
        />
      </div>
    </div>
  );
}
