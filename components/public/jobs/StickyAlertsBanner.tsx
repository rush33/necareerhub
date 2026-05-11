"use client";

import { useEffect, useState } from "react";

import { createClient } from "@/lib/supabase/client";

import { ChannelsBanner } from "../banner/ChannelsBanner";

interface StickyAlertsBannerProps {
  state: string;
  ctaHref?: string;
}

export default function StickyAlertsBanner({}: StickyAlertsBannerProps) {
  const [isGuest, setIsGuest] = useState(true);
  const [isAuthResolved, setIsAuthResolved] = useState(false);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const supabase = createClient();
    let isMounted = true;

    void supabase.auth.getSession().then(({ data: { session } }) => {
      if (!isMounted) return;
      setIsGuest(!session);
      setIsAuthResolved(true);
    });

    const {
      data: { subscription },
    } = supabase.auth.onAuthStateChange((_event, session) => {
      if (!isMounted) return;
      setIsGuest(!session);
      setIsAuthResolved(true);
    });

    return () => {
      isMounted = false;
      subscription.unsubscribe();
    };
  }, []);

  useEffect(() => {
    const updateVisibility = () => {
      const root = document.documentElement;
      const scrollableHeight = root.scrollHeight - window.innerHeight;

      if (scrollableHeight <= 0) {
        setIsVisible(false);

        return;
      }

      const scrollProgress = window.scrollY / scrollableHeight;

      setIsVisible(scrollProgress >= 0.1);
    };

    updateVisibility();
    window.addEventListener("scroll", updateVisibility, { passive: true });
    window.addEventListener("resize", updateVisibility);

    return () => {
      window.removeEventListener("scroll", updateVisibility);
      window.removeEventListener("resize", updateVisibility);
    };
  }, []);

  if (!isAuthResolved) return null;
  if (!isGuest || !isVisible) return null;

  return (
    <div className="fixed inset-x-3 bottom-3 z-50 md:hidden">
      <ChannelsBanner />
    </div>
  );
}
