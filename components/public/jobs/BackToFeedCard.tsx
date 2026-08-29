"use client";
import { useEffect, useState } from "react";
import Link from "next/link";
import { Card } from "@heroui/card";
import { Button } from "@heroui/button";
import { Skeleton } from "@heroui/skeleton";
import { LuLock } from "react-icons/lu";

import { jobCard } from "@/components/heroui/primitives";
import { useAuth } from "@/components/auth/AuthProvider";
import { createPublicServerClient } from "@/lib/supabase/public-server";

const BackToFeedCard = () => {
  const { user, isAuthenticated } = useAuth();
  const [count, setCount] = useState<number>(0);
  const [displayCount, setDisplayCount] = useState<number>(0);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (isAuthenticated === null) return;

    if (!user?.id) {
      setLoading(false);
      setCount(0);

      return;
    }
    const supabase = createPublicServerClient();
    const controller = new AbortController();

    supabase
      .rpc("get_eligible_jobs_count" as any, { p_user_id: user.id })
      .abortSignal(controller.signal)
      .then(({ data, error }) => {
        if (error) {
          console.error(error);
          setCount(0);
        } else {
          setCount(data ?? 0);
        }
        setLoading(false);
      });

    return () => controller.abort();
  }, [user?.id, isAuthenticated]);

  // Count-up animation when loading finishes
  useEffect(() => {
    if (loading || count === 0) return;
    let start = 0;
    const duration = 400;
    const stepTime = 16;
    const steps = Math.ceil(duration / stepTime);
    const increment = count / steps;
    const timer = setInterval(() => {
      start += increment;
      if (start >= count) {
        setDisplayCount(count);
        clearInterval(timer);
      } else {
        setDisplayCount(Math.floor(start));
      }
    }, stepTime);

    return () => clearInterval(timer);
  }, [loading, count]);

  return (
    <Card
      isBlurred
      className={`${jobCard({ isBlurred: true })} relative max-w-4xl mx-auto p-5 md:p-7 border border-[#c986e6] bg-[#c986e6]/[0.04] dark:bg-[#c986e6]/[0.06]`}
      shadow="none"
    >
      {/* w-full ensures the container spans the entire card */}
      <div className="flex w-full flex-col md:grid md:grid-cols-[minmax(0,1fr)_auto] md:items-center gap-6 md:gap-8">
        {/* Let the text grow naturally on desktop while keeping the CTA compact. */}
        <div className="min-w-0">
          {loading ? (
            <>
              <Skeleton className="h-4 w-40 rounded-md bg-[#c986e6]/20 mb-3" />
              <Skeleton className="h-12 w-52 rounded-xl bg-[#c986e6]/20 mb-3" />
              <Skeleton className="h-4 w-64 rounded-lg bg-[#c986e6]/20" />
            </>
          ) : (
            <>
              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#c986e6]">
                Eligible Jobs
              </p>

              <div className="mt-2 flex flex-wrap items-center gap-x-3 gap-y-1">
                {user?.id ? (
                  <span
                    aria-live="polite"
                    className="text-5xl md:text-6xl font-black leading-none tracking-tight text-slate-900 dark:text-white"
                  >
                    {displayCount}
                  </span>
                ) : (
                  <div className="inline-flex items-center gap-2">
                    <span
                      aria-live="polite"
                      className="text-5xl md:text-6xl font-black leading-none tracking-tight text-slate-900 dark:text-white blur-[6px] select-none"
                    >
                      12
                    </span>
                    <LuLock className="w-7 h-7 text-[#c986e6]" />
                  </div>
                )}

                <span className="text-xl md:text-2xl font-bold leading-none text-slate-900 dark:text-white">
                  jobs found for you
                </span>
              </div>

              <p className="mt-2 text-sm md:text-base text-slate-500 dark:text-[#a897b8]">
                Based on your qualification, age &amp; experience
              </p>
            </>
          )}
        </div>

        {/* CTA - shrink-0 ensures the button never gets squished by the flex-1 container */}
        <Button
          as={Link}
          className="w-full md:w-auto md:min-w-56 md:px-10 md:py-4 md:text-sm
    rounded-2xl
    bg-purple-900
    text-fuchsia-100
    border border-fuchsia-800/50
    font-semibold
    transition-colors duration-200"
          color="primary"
          href={user?.id ? "/jobs-for-you" : "/login"}
          size="md"
        >
          {user?.id ? "View My Jobs →" : "Unlock eligible jobs"}
        </Button>
      </div>
    </Card>
  );
};

export default BackToFeedCard;
