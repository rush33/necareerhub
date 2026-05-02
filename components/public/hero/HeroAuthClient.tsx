"use client";

import { Button } from "@heroui/button";
import { useEffect, useState } from "react";
import { HiMiniBellAlert } from "react-icons/hi2";
import Link from "next/link";
import { FaWhatsapp, FaTelegram } from "react-icons/fa";
import { usePostHog } from "posthog-js/react";

import { createClient } from "@/lib/supabase/client";
import { AuthState } from "@/types/job";
import { TELEGRAM_LINK, WHATSAPP_LINK } from "@/lib/constants/constants";

// Three states:
// - null  → session check in flight, render guest UI (no flicker for guests,
//           imperceptible swap for logged-in users since it's a small element)
// - false → confirmed guest
// - true  → confirmed logged in

export default function HeroAuthClient() {
  const posthog = usePostHog();
  const [isLoggedIn, setIsLoggedIn] = useState<AuthState>(null);

  useEffect(() => {
    // getSession() reads from localStorage — no network call
    const supabase = createClient();

    supabase.auth.getSession().then(({ data }) => {
      setIsLoggedIn(!!data.session);
    });
  }, []);

  if (isLoggedIn === true) {
    return (
      <div className="mt-4 flex justify-center">
        <div className="flex items-center justify-center gap-4 text-sm">
          <a
            className="flex items-center gap-1.5 text-green-500 dark:text-green-400 hover:opacity-80 transition-opacity underline underline-offset-4 decoration-dotted"
            href={WHATSAPP_LINK}
            rel="noreferrer"
            target="_blank"
          >
            <FaWhatsapp className="h-4 w-4" />
            WhatsApp
          </a>

          <span className="text-default-600">•</span>

          <a
            className="flex items-center gap-1.5 text-sky-500 dark:text-sky-400 hover:opacity-80 transition-opacity underline underline-offset-4 decoration-dotted"
            href={TELEGRAM_LINK}
            rel="noreferrer"
            target="_blank"
          >
            <FaTelegram className="h-4 w-4" />
            Telegram
          </a>
        </div>
      </div>
    );
  }

  // Guest view
  return (
    <div>
      <div className="text-sm md:text-base mt-2 text-default-600 text-center">
        Choose your job categories, get alerts and email reminders before jobs
        expire.
      </div>
      <div className="w-full max-w-3xl mx-auto mt-4">
        <Button
          as={Link}
          className="
              w-full sm:w-auto
              rounded-2xl
              bg-gradient-to-r from-violet-500 to-purple-600
              text-white font-semibold
              shadow-lg shadow-violet-500/20
              transition-all duration-200
              hover:shadow-violet-500/40
              hover:-translate-y-0.5
              px-7 py-3
            "
          href="/login"
          startContent={<HiMiniBellAlert className="w-4 h-4" />}
          variant="solid"
          onPress={() => posthog.capture("hero_signup_cta_clicked")}
        >
          Sign up to enable alerts
        </Button>
      </div>
      <p className="text-default-500 text-xs text-center mt-2">
        Free • No spam • Only verified notifications
      </p>
    </div>
  );
}
