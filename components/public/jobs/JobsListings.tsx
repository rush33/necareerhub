"use client";
import { Button } from "@heroui/button";
import { useEffect, useState, useTransition } from "react";

import { Cursor, JobListingProps } from "@/types/job";
import { loadMoreJobs } from "@/app/(public)/actions";
import { createClient } from "@/lib/supabase/client";
import { useAuth } from "@/components/auth/AuthProvider";
import { QUALIFICATIONS } from "@/lib/constants/qualifications";
import { getStateName, normalizeString } from "@/utils/helpers";

import { ExpiringJobsSection } from "./ExpiringJobsSection";
import { MainJobsSection } from "./MainJobsSection";

const JobsListings = ({
  jobs: initialJobs,
  expiringJobs,
  hasMore: initialHasMore,
  searchParams,
  viewMode,
  currentState,
  initialCursor,
  isGuest: initialIsGuest,
}: JobListingProps & {
  initialCursor: Cursor | null;
  isGuest: boolean;
}) => {
  const { isAuthenticated, user } = useAuth();
  const [currentJobs, setCurrentJobs] = useState(initialJobs);
  const [currentExpiringJobs, setCurrentExpiringJobs] = useState(expiringJobs);
  const [isAuthLoading, setIsAuthLoading] = useState(isAuthenticated === null);
  const [savedJobIds, setSavedJobIds] = useState<string[]>([]);
  const [hasMore, setHasMore] = useState(initialHasMore);
  const [isPending, startTransition] = useTransition();
  const [cursor, setCursor] = useState<Cursor | null>(initialCursor);
  const isGuest =
    isAuthenticated === null ? initialIsGuest : !Boolean(isAuthenticated);

  const mapJobsWithAuth = (
    jobs: typeof initialJobs,
    ids: string[] = savedJobIds,
    loggedIn = !isGuest,
  ) => {
    if (!loggedIn) return jobs;

    const savedIds = new Set(ids);

    return jobs.map((job) => ({
      ...job,
      isLoggedIn: true,
      isSaved: savedIds.has(String(job.id)),
    }));
  };

  useEffect(() => {
    setCurrentJobs(mapJobsWithAuth(initialJobs));
    setCurrentExpiringJobs(mapJobsWithAuth(expiringJobs));
  }, [initialJobs, expiringJobs, isGuest, savedJobIds]);

  useEffect(() => {
    setHasMore(initialHasMore);
    setCursor(initialCursor);
  }, [initialHasMore, initialCursor]);

  useEffect(() => {
    if (isAuthenticated === null) {
      setIsAuthLoading(true);

      return;
    }

    if (!isAuthenticated || !user?.id) {
      setSavedJobIds([]);
      setIsAuthLoading(false);

      return;
    }

    let mounted = true;
    const supabase = createClient();

    const hydrateSavedJobs = async () => {
      const { data: savedJobs } = await supabase
        .from("saved_jobs")
        .select("job_id")
        .eq("user_id", user.id);

      if (!mounted) return;

      const savedIds = (savedJobs ?? []).map((s) => String(s.job_id));

      setSavedJobIds(savedIds);
      setCurrentJobs(mapJobsWithAuth(initialJobs, savedIds, true));
      setCurrentExpiringJobs(mapJobsWithAuth(expiringJobs, savedIds, true));
      setIsAuthLoading(false);
    };

    void hydrateSavedJobs();

    return () => {
      mounted = false;
    };
  }, [isAuthenticated, user?.id, initialJobs, expiringJobs]);

  const showExpiring = viewMode === "home" && expiringJobs.length > 0;
  const stateName = getStateName(searchParams.state ?? "") ?? "State";
  const qualificationLabel = searchParams.qualification
    ? QUALIFICATIONS.find((q) => q.value === searchParams.qualification)?.label
    : undefined;

  const handleLoadMore = () => {
    if (!cursor) return;

    startTransition(async () => {
      const result = await loadMoreJobs(
        searchParams,
        cursor,
        viewMode === "state" ? "state" : "home",
      );

      const mappedNewJobs = mapJobsWithAuth(result.jobs);

      setCurrentJobs((prev) => [...prev, ...mappedNewJobs]);
      setHasMore(result.hasMore);
      setCursor(result.nextCursor ?? null);
    });
  };

  const splitState = currentState ?? searchParams.state ?? "";
  const normalizedSplitState = normalizeString(splitState);
  const stateJobs = currentJobs.filter(
    (job) => normalizeString(job.state) === normalizedSplitState,
  );
  const allIndiaJobs = currentJobs.filter(
    (job) =>
      normalizeString(job.state) === "allindia" ||
      normalizeString(job.state) === "all",
  );
  const isStatePage =
    viewMode !== "home" && (viewMode === "state" || Boolean(currentState));

  return (
    <main className="lg:col-span-3 space-y-6">
      {viewMode === "home" && (
        <>
          {showExpiring && (
            <ExpiringJobsSection
              isAuthLoading={isAuthLoading}
              jobs={currentExpiringJobs}
            />
          )}
          <MainJobsSection
            hasExpiring={showExpiring}
            isAuthLoading={isAuthLoading}
            isGuest={isGuest}
            jobs={currentJobs}
            qualificationLabel={qualificationLabel}
            stateName={stateName}
          />
        </>
      )}

      {isStatePage && (
        <>
          {stateJobs.length > 0 && (
            <MainJobsSection
              isAuthLoading={isAuthLoading}
              isGuest={isGuest}
              jobs={stateJobs}
              sectionTitle={`${stateName} State Level Jobs`}
              stateName={stateName}
            />
          )}
          {allIndiaJobs.length > 0 && (
            <MainJobsSection
              isAuthLoading={isAuthLoading}
              isGuest={isGuest}
              jobs={allIndiaJobs}
              sectionTitle="All India Jobs"
              stateName={stateName}
            />
          )}
          {currentJobs.length === 0 && (
            <MainJobsSection
              isAuthLoading={isAuthLoading}
              isGuest={isGuest}
              jobs={[]}
              stateName={stateName}
            />
          )}
        </>
      )}

      {viewMode === "filtered" && (
        <MainJobsSection
          isAuthLoading={isAuthLoading}
          isGuest={isGuest}
          jobs={currentJobs}
          qualificationLabel={qualificationLabel}
          sectionTitle="Search Results"
          stateName={stateName}
        />
      )}

      {hasMore && currentJobs.length > 0 && (
        <div className="flex justify-center mt-4">
          <Button
            color="secondary"
            disabled={isPending}
            isLoading={isPending}
            size="sm"
            variant="flat"
            onPress={handleLoadMore}
          >
            {isPending ? "Loading" : "View More Jobs"}
          </Button>
        </div>
      )}
    </main>
  );
};

export default JobsListings;
