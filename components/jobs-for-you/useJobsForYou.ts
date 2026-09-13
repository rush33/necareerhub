"use client";

import { useEffect, useMemo, useState } from "react";
import { useRouter } from "next/navigation";

import { useAuth } from "@/components/auth/AuthProvider";
import { createClient } from "@/lib/supabase/client";
import { mapToJobCardWithAuth } from "@/lib/jobs/mappers";
import { DbJobCardRow } from "@/types/db";

import { formatSalary } from "./utils";
import { MatchedJob, PersonalisedJobRow } from "./types";

export function useJobsForYou() {
  const router = useRouter();
  const { isAuthenticated, user } = useAuth();
  const supabase = useMemo(() => createClient(), []);

  const [loading, setLoading] = useState<boolean>(true);
  const [jobs, setJobs] = useState<MatchedJob[]>([]);
  const [error, setError] = useState<Error | null>(null);

  useEffect(() => {
    if (isAuthenticated === null) return;

    if (!isAuthenticated || !user?.id) return;

    const userId = user.id;
    let cancelled = false;

    async function loadJobs() {
      setLoading(true);
      setError(null);

      try {
        const { data: matchedRows, error: rpcError } = await supabase.rpc(
          "get_eligible_jobs_mvp" as any,
          { p_user_id: userId },
        );

        if (cancelled) return;

        if (rpcError) {
          console.error(
            "[JobsForYouPage] Failed to fetch eligible jobs:",
            rpcError,
          );
          setError(rpcError);

          return;
        }

        const matches = (matchedRows ?? []) as PersonalisedJobRow[];

        if (matches.length === 0) {
          setJobs([]);

          return;
        }

        const matchMap = new Map(matches.map((match) => [match.id, match]));
        const jobIds = matches.map((match) => match.id);

        const { data: jobsData, error: dbError } = await supabase
          .from("jobs")
          .select(
            `
            id,
            slug,
            title,
            category,
            state_id,
            salary_min,
            salary_max,
            last_date,
            created_at,
            is_active,
            departments (
              name,
              image_url
            )
          `,
          )
          .in("id", jobIds)
          .overrideTypes<DbJobCardRow[]>();

        if (cancelled) return;

        if (dbError) {
          console.error(
            "[JobsForYouPage] Failed to load matched job details:",
            dbError,
          );
          setError(dbError);

          return;
        }

        if (!jobsData) {
          setJobs([]);

          return;
        }

        const matchedJobs = (jobsData as DbJobCardRow[])
          .map((job) => {
            const match = matchMap.get(job.id);
            const details = job as DbJobCardRow & {
              salary_min?: number | null;
              salary_max?: number | null;
            };

            return {
              jobCardProps: {
                ...mapToJobCardWithAuth(job, { isLoggedIn: true }),
                roleName: match?.role_name || undefined,
              },
              score: match?.total_relevance_score ?? 0,
              salary: formatSalary(details.salary_min, details.salary_max),
            };
          })
          .sort((a, b) => b.score - a.score);

        if (!cancelled) setJobs(matchedJobs);
      } catch (requestError) {
        if (cancelled) return;

        const normalizedError =
          requestError instanceof Error
            ? requestError
            : new Error("Failed to load your matched jobs");

        console.error(
          "[JobsForYouPage] Failed to load matched jobs:",
          normalizedError,
        );
        setError(normalizedError);
      } finally {
        if (!cancelled) setLoading(false);
      }
    }

    void loadJobs();

    return () => {
      cancelled = true;
    };
  }, [isAuthenticated, router, supabase, user?.id]);

  return { jobs, loading, error, userName: user?.name || "Candidate" };
}
