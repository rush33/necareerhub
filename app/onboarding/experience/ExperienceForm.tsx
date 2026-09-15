"use client";

import { useState, useTransition } from "react";
import { motion } from "framer-motion";

import OnboardingBottomBar from "@/components/onboarding/OnboardingBottomBar";

const EXPERIENCE_LEVELS = [
  {
    title: "Fresher",
    description:
      "Just starting out. Show me entry-level government jobs I can apply for right now.",
    image:
      "https://images.unsplash.com/photo-1497366754035-f200968a6e72?q=80&w=1200&auto=format&fit=crop",
  },
  {
    title: "Experienced",
    description: "I've worked before. Use my experience when matching jobs.",
    image:
      "https://images.unsplash.com/photo-1497366811353-6870744d04b2?q=80&w=1200&auto=format&fit=crop",
  },
];

export default function ExperienceForm() {
  const [selectedLevel, setSelectedLevel] = useState("");
  const [error, setError] = useState("");
  const [isPending, startTransition] = useTransition();

  function handleContinue() {
    if (!selectedLevel) {
      setError("Please select your experience level.");

      return;
    }
    setError("");

    startTransition(async () => {
      const nextHref =
        selectedLevel === "Fresher"
          ? "/onboarding/contact"
          : "/onboarding/functional-area";

      window.location.href = nextHref;
    });
  }

  return (
    <div className="text-slate-900 dark:text-white">
      <div className="mx-auto flex w-full max-w-md md:max-w-4xl flex-col">
        {/* Cards */}
        <div className="flex-1 space-y-5 md:space-y-0 md:grid md:grid-cols-2 md:gap-6 overflow-y-auto px-5 pb-42 md:pb-16 pt-10 md:pt-16">
          {EXPERIENCE_LEVELS.map((item, index) => {
            const isSelected = selectedLevel === item.title;

            return (
              <motion.button
                key={item.title}
                animate={{ opacity: 1, y: 0 }}
                className="relative w-full text-left focus:outline-none"
                disabled={isPending}
                initial={{ opacity: 0, y: 20 }}
                transition={{
                  duration: 0.4,
                  delay: index * 0.1,
                  ease: "easeOut",
                }}
                type="button"
                whileHover={{ scale: 1.01 }}
                whileTap={{ scale: 0.99 }}
                onClick={() => setSelectedLevel(item.title)}
              >
                {/* Glow */}
                {isSelected && (
                  <div className="absolute -inset-[2px] rounded-[2.2rem] bg-[#9d31bd] dark:bg-[#e7a0f6] opacity-70 blur-md" />
                )}

                {/* Card */}
                <div
                  className={`
                    relative overflow-hidden rounded-[2rem]
                    border transition-all duration-300
                    min-h-[40vh]
                    ${isSelected ? "border-[#9d31bd] dark:border-[#efb4ff]" : "border-slate-200 dark:border-white/10"}
                  `}
                >
                  {/* Background */}
                  <div
                    className={`
                      absolute inset-0 bg-cover bg-center transition-all duration-500
                      ${
                        isSelected
                          ? "scale-105 brightness-125 saturate-125"
                          : "brightness-75"
                      }
                    `}
                    style={{
                      backgroundImage: `url(${item.image})`,
                    }}
                  />

                  {/* Dark Overlay */}
                  <div
                    className={`
                      absolute inset-0 transition-all duration-300
                      ${isSelected ? "bg-[#08071f]/55" : "bg-[#08071f]/80"}
                    `}
                  />

                  {/* Gradient Overlay */}
                  <div
                    className={`
                      absolute inset-0 transition-all duration-300
                      ${
                        isSelected
                          ? "bg-gradient-to-b from-[#24143b]/40 via-[#120f2b]/55 to-[#05051d]"
                          : "bg-gradient-to-b from-[#120f2b]/70 via-[#120f2b]/80 to-[#05051d]"
                      }
                    `}
                  />

                  {/* Content */}
                  <div className="relative flex min-h-[40vh] flex-col justify-center px-7 py-12">
                    <h2
                      className={`
                        text-3xl md:text-4xl font-black tracking-[-0.05em]
                        transition-colors duration-300
                        ${isSelected ? "text-white" : "text-[#ece9ff]"}
                      `}
                    >
                      {item.title}
                    </h2>

                    <p
                      className={`
                        mt-5 max-w-[320px] text-sm md:text-base
                        transition-colors duration-300
                        ${isSelected ? "text-[#f4e8f7]" : "text-[#d1c7de]"}
                      `}
                    >
                      {item.description}
                    </p>
                  </div>
                </div>
              </motion.button>
            );
          })}
        </div>

        {/* Error Banner */}
        {error && (
          <div className="mx-6 mt-2 rounded-2xl border border-red-500/20 bg-red-500/10 p-4 md:mx-auto md:w-full md:max-w-4xl">
            <p className="text-sm font-medium text-red-600 dark:text-red-300 md:text-base">
              {error}
            </p>
          </div>
        )}

        {/* Continue Button */}
        <OnboardingBottomBar
          backHref="/onboarding/preferences"
          isDisabled={isPending || !selectedLevel}
          isLoading={isPending}
          onNextClick={handleContinue}
        />
      </div>
    </div>
  );
}
