"use client";

import { useAuth } from "@/components/auth/AuthProvider";
import JobsForYouContent from "@/components/jobs-for-you/JobsForYouContent";
import JobsForYouUpgradeEmptyState from "@/components/jobs-for-you/JobsForYouUpgradeEmptyState";

export default function JobsForYouPage() {
  const { jobRecsProfileStatus } = useAuth();

  if (jobRecsProfileStatus === "needs_upgrade") {
    return <JobsForYouUpgradeEmptyState />;
  }

  return <JobsForYouContent />;
}
