"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";

import OnboardingBottomBar from "@/components/onboarding/OnboardingBottomBar";
import DemoMatchedCard from "@/components/auth/DemoMatchedCard";
import LoginCard from "@/components/auth/LoginCard";

export default function LoginPage() {
  const [showLogin, setShowLogin] = useState(false);

  return (
    <div className="relative min-h-[calc(100vh-64px)] w-full flex md:items-center px-4">
      <div className="px-4 pt-8 pb-28 md:pb-8 relative z-10 mx-auto flex w-full max-w-7xl flex-col md:flex-row md:items-center md:justify-between md:gap-12 md:px-12">
        {/* Left column: Hero + demo card */}
        <div className="flex flex-col gap-8 md:max-w-xl">
          <motion.div
            animate={{ opacity: 1, y: 0 }}
            className="space-y-6 text-center md:text-left"
            initial={{ opacity: 0, y: 15 }}
            transition={{ duration: 0.4, ease: "easeOut" }}
          >
            <h1 className="text-4xl md:text-5xl font-extrabold leading-[1.05] tracking-tight">
              Get jobs you can{" "}
              <span className="italic text-[#9d31bd] dark:text-[#e79cff]">
                actually
              </span>{" "}
              apply to.
            </h1>
            <p className="text-sm md:text-base text-slate-600 dark:text-[#cabfd8] md:max-w-md">
              We find jobs you&apos;re eligible for and remind you before last
              date.
            </p>
          </motion.div>

          <motion.div
            animate={{ y: [0, -12, 0] }}
            className="w-full"
            transition={{
              duration: 2,
              repeat: Infinity,
              ease: "easeInOut",
            }}
          >
            <DemoMatchedCard setShowLogin={setShowLogin} />
          </motion.div>
        </div>

        {/* Right column: LoginCard, desktop only */}
        <div className="hidden md:block md:shrink-0 md:w-full md:max-w-sm">
          <LoginCard />
        </div>
      </div>

      {/* Mobile: fixed bottom bar triggers the animated LoginCard sheet */}
      <div className="md:hidden">
        <OnboardingBottomBar
          isCentered
          nextSubText="Takes 2 minutes."
          nextText="Find My Eligible Jobs"
          onNextClick={() => setShowLogin(true)}
        />
      </div>

      {/* Animated LoginCard overlay (mobile only) */}
      <AnimatePresence>
        {showLogin && (
          <>
            <motion.div
              animate={{ opacity: 1 }}
              className="fixed inset-0 z-40 bg-black/60 backdrop-blur-sm md:hidden"
              exit={{ opacity: 0 }}
              initial={{ opacity: 0 }}
              transition={{ duration: 0.2 }}
              onClick={() => setShowLogin(false)}
            />

            <motion.div
              animate={{ y: 0, opacity: 1 }}
              className="fixed bottom-0 left-0 right-0 z-50 px-4 pb-4 md:hidden"
              exit={{ y: 60, opacity: 0 }}
              initial={{ y: 60, opacity: 0 }}
              transition={{ duration: 0.3, ease: "easeOut" }}
            >
              <LoginCard />
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </div>
  );
}
