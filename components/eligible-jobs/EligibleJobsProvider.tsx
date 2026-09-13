"use client";

import {
  createContext,
  ReactNode,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
} from "react";

import { useAuth } from "@/components/auth/AuthProvider";
import { createClient } from "@/lib/supabase/client";

type EligibleJobsContextValue = {
  eligibleJobsCount: number;
  isEligibleJobsCountLoading: boolean;
  eligibleJobsCountError: Error | null;
  refreshEligibleJobsCount: () => Promise<void>;
};

const EligibleJobsContext = createContext<EligibleJobsContextValue | null>(
  null,
);

export function EligibleJobsProvider({ children }: { children: ReactNode }) {
  const { isAuthenticated, user } = useAuth();
  const supabase = useMemo(() => createClient(), []);
  const [eligibleJobsCount, setEligibleJobsCount] = useState(0);
  const [isEligibleJobsCountLoading, setIsEligibleJobsCountLoading] =
    useState(true);
  const [eligibleJobsCountError, setEligibleJobsCountError] =
    useState<Error | null>(null);

  const loadedUserIdRef = useRef<string | null>(null);
  const inFlightUserIdRef = useRef<string | null>(null);
  const requestIdRef = useRef(0);
  const controllerRef = useRef<AbortController | null>(null);

  const fetchEligibleJobsCount = useCallback(
    async (userId: string, force = false) => {
      if (
        !force &&
        (loadedUserIdRef.current === userId ||
          inFlightUserIdRef.current === userId)
      ) {
        return;
      }

      controllerRef.current?.abort();

      const controller = new AbortController();
      const requestId = ++requestIdRef.current;

      controllerRef.current = controller;
      inFlightUserIdRef.current = userId;
      setIsEligibleJobsCountLoading(true);
      setEligibleJobsCountError(null);

      try {
        const { data, error } = await supabase
          .rpc("get_eligible_jobs_count", { p_user_id: userId })
          .abortSignal(controller.signal);

        if (requestId !== requestIdRef.current) return;

        if (error) {
          console.error(
            "[EligibleJobsProvider] Failed to fetch eligible jobs count:",
            error,
          );
          setEligibleJobsCount(0);
          setEligibleJobsCountError(error);
        } else {
          setEligibleJobsCount(data ?? 0);
          setEligibleJobsCountError(null);
        }
      } catch (error) {
        if (requestId !== requestIdRef.current) return;

        if (error instanceof Error && error.name === "AbortError") return;

        const normalizedError =
          error instanceof Error
            ? error
            : new Error("Failed to fetch eligible jobs count");

        console.error(
          "[EligibleJobsProvider] Failed to fetch eligible jobs count:",
          normalizedError,
        );
        setEligibleJobsCount(0);
        setEligibleJobsCountError(normalizedError);
      } finally {
        if (requestId === requestIdRef.current) {
          loadedUserIdRef.current = userId;
          inFlightUserIdRef.current = null;
          controllerRef.current = null;
          setIsEligibleJobsCountLoading(false);
        }
      }
    },
    [supabase],
  );

  useEffect(() => {
    if (isAuthenticated === null || (isAuthenticated && !user?.id)) return;

    if (!isAuthenticated || !user?.id) {
      requestIdRef.current += 1;
      controllerRef.current?.abort();
      controllerRef.current = null;
      loadedUserIdRef.current = null;
      inFlightUserIdRef.current = null;
      setEligibleJobsCount(0);
      setEligibleJobsCountError(null);
      setIsEligibleJobsCountLoading(false);

      return;
    }

    if (loadedUserIdRef.current !== user.id) {
      setEligibleJobsCount(0);
      setEligibleJobsCountError(null);
      void fetchEligibleJobsCount(user.id);
    }
  }, [fetchEligibleJobsCount, isAuthenticated, user?.id]);

  useEffect(
    () => () => {
      requestIdRef.current += 1;
      controllerRef.current?.abort();
    },
    [],
  );

  const refreshEligibleJobsCount = useCallback(async () => {
    if (!isAuthenticated || !user?.id) return;

    loadedUserIdRef.current = null;
    await fetchEligibleJobsCount(user.id, true);
  }, [fetchEligibleJobsCount, isAuthenticated, user?.id]);

  const value = useMemo(
    () => ({
      eligibleJobsCount,
      isEligibleJobsCountLoading,
      eligibleJobsCountError,
      refreshEligibleJobsCount,
    }),
    [
      eligibleJobsCount,
      isEligibleJobsCountLoading,
      eligibleJobsCountError,
      refreshEligibleJobsCount,
    ],
  );

  return (
    <EligibleJobsContext.Provider value={value}>
      {children}
    </EligibleJobsContext.Provider>
  );
}

export function useEligibleJobs() {
  const context = useContext(EligibleJobsContext);

  if (!context) {
    throw new Error("useEligibleJobs must be used within EligibleJobsProvider");
  }

  return context;
}
