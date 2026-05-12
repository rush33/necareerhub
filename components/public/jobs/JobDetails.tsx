"use client";

import { Button } from "@heroui/button";
import { ArrowLeftIcon } from "@heroicons/react/24/outline";
import { Card } from "@heroui/card";
import { useEffect, useState } from "react";

import JobHeader from "@/components/public/jobs/JobHeader";
import { JobDetailsProps } from "@/types/job";
import { createClient } from "@/lib/supabase/client";

import { StickyDeadlineBanner } from "../banner/StickyDeadlineBanner";
import { ChannelsBanner } from "../banner/ChannelsBanner";

import JobDescription from "./JobDescription";
import { JobDetailsActionButtons } from "./JobDetailsActionButton";

const JobDetails = ({ job, isLoggedIn }: JobDetailsProps) => {
  const [isLoggedInClient, setIsLoggedInClient] = useState(isLoggedIn);
  const [isSavedClient, setIsSavedClient] = useState(job.isSaved);

  useEffect(() => {
    const hasNechAuthCookie = document.cookie.split(";").some((cookiePart) => {
      const [name, ...rest] = cookiePart.trim().split("=");

      if (name !== "nech-auth") return false;

      return rest.join("=").trim() !== "";
    });

    setIsLoggedInClient(hasNechAuthCookie);

    if (!hasNechAuthCookie) {
      setIsSavedClient(false);

      return;
    }

    let isMounted = true;

    const hydrateSavedState = async () => {
      const supabase = createClient();
      const {
        data: { user },
      } = await supabase.auth.getUser();

      if (!user) {
        if (!isMounted) return;

        setIsLoggedInClient(false);
        setIsSavedClient(false);

        return;
      }

      const { data: savedJob } = await supabase
        .from("saved_jobs")
        .select("job_id")
        .eq("job_id", job.id)
        .eq("user_id", user.id)
        .maybeSingle();

      if (!isMounted) return;

      setIsSavedClient(!!savedJob);
    };

    void hydrateSavedState();

    return () => {
      isMounted = false;
    };
  }, [job.id]);

  const clientJob = { ...job, isSaved: isSavedClient };

  return (
    <>
      <div className="hidden md:flex">
        <Button
          className="mb-4"
          startContent={<ArrowLeftIcon className="h-4 w-4" />}
          variant="light"
          onPress={() => window.history.back()}
        >
          Back
        </Button>
      </div>

      <div className="max-w-7xl mx-auto pb-12 md:pb-24 grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* MAIN CONTENT */}
        <div className="lg:col-span-2 space-y-6">
          <JobHeader
            applicationFee={job.applicationFee}
            category={job.category}
            createdAt={job.createdAt}
            departmentLogo={job.departmentLogo}
            departmentName={job.departmentName}
            lastDate={job.lastDate}
            overview={job.overview}
            salaryMax={job.salaryMax ?? undefined}
            salaryMin={job.salaryMin ?? undefined}
            title={job.title}
          />

          <StickyDeadlineBanner
            isLoggedIn={isLoggedInClient}
            lastDate={job.lastDate}
          />

          {isLoggedInClient && (
            <div>
              <span className="text-yellow-600 dark:text-yellow-400 underline underline-offset-4 decoration-dotted decoration-yellow-400/50 text-xs md:text-sm mb-5">
                🔔 Hint: Save this job to get a reminder before last date.
              </span>
            </div>
          )}

          <JobDescription content={job.description} />
          {!isLoggedInClient && (
            <div className="block md:hidden">
              <ChannelsBanner />
            </div>
          )}
        </div>

        {/* ACTION SIDEBAR */}
        <aside className="hidden lg:block sticky top-24 h-fit">
          <Card
            className="border border-default-200 rounded-xl p-6 bg-content1 space-y-4"
            shadow="none"
          >
            <h3 className="text-xl font-semibold">Important Links</h3>
            <JobDetailsActionButtons
              isLoggedIn={isLoggedInClient}
              job={clientJob}
            />
          </Card>

          {!isLoggedInClient && (
            <div className="mt-4">
              <ChannelsBanner />
            </div>
          )}
        </aside>

        {/* MOBILE STICKY ACTION BAR */}
        <div className="fixed bottom-0 left-0 right-0 z-50 lg:hidden">
          <div className="dark:bg-[#0f0d18] border-t border-default-200 bg-content1 px-3 py-2">
            <JobDetailsActionButtons
              isMobile
              isLoggedIn={isLoggedInClient}
              job={clientJob}
            />
          </div>
        </div>
      </div>
    </>
  );
};

export default JobDetails;
