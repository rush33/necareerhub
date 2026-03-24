"use client";

import { Button } from "@heroui/button";
import { useEffect, useState } from "react";
import { FaWhatsapp } from "react-icons/fa";
import { HiMiniBellAlert } from "react-icons/hi2";
import Link from "next/link";

import { WHATSAPP_LINK } from "@/lib/constants/constants";
import { createClient } from "@/lib/supabase/client";
import { AuthState } from "@/types/job";

// Three states:
// - null  → session check in flight, render guest UI (no flicker for guests,
//           imperceptible swap for logged-in users since it's a small element)
// - false → confirmed guest
// - true  → confirmed logged in

export default function HeroAuthClient() {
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
        <a
          className="
            inline-flex items-center gap-2
            text-xs md:text-sm
            text-green-400
            underline decoration-dotted
            underline-offset-4
            transition-opacity duration-200
            hover:opacity-80
          "
          href={WHATSAPP_LINK}
        >
          <FaWhatsapp className="w-4 h-4" />
          Join WhatsApp Channel
        </a>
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
      <div className="w-full max-w-3xl mx-auto">
        <div
          className="
            mt-4
            flex flex-col sm:flex-row
            gap-4 gap-x-6
            justify-center
            md:bg-white/5
            md:backdrop-blur-md
            md:border md:border-white/10
            md:rounded-3xl
            md:px-6 md:py-4
          "
        >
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
          >
            Sign up to enable alerts
          </Button>
        </div>
      </div>
      <p className="text-default-500 text-xs text-center mt-2">
        Free • No spam • Only verified notifications
      </p>
    </div>
  );
}
