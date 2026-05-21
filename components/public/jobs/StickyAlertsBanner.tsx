"use client";

import { useEffect, useState } from "react";

import { useAuth } from "@/components/auth/AuthProvider";

import { ChannelsBanner } from "../banner/ChannelsBanner";

interface StickyAlertsBannerProps {
  state: string;
  ctaHref?: string;
}

export default function StickyAlertsBanner({}: StickyAlertsBannerProps) {
  const { isAuthenticated } = useAuth();
  const [isVisible, setIsVisible] = useState(false);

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

  if (isAuthenticated === null) return null;
  if (isAuthenticated || !isVisible) return null;

  return (
    <div className="fixed inset-x-3 bottom-3 z-50 md:hidden">
      <ChannelsBanner />
    </div>
  );
}
