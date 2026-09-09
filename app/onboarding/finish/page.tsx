import type { FinishJobCard } from "@/types/onboarding";

import { redirect } from "next/navigation";

import { createServerSupabaseClient } from "@/lib/supabase/server";

import FinishClient from "./FinishClient";

export const metadata = { title: "Onboarding Finish" };

export default async function OnboardingFinishPage() {
  console.log(
    "Server-side: [/onboarding/finish] Loading finish onboarding page...",
  );
  const supabase = await createServerSupabaseClient();

  const {
    data: { user },
    error: authError,
  } = await supabase.auth.getUser();

  if (authError || !user) {
    console.error(
      "Server-side: [/onboarding/finish] Authentication failed or session missing:",
      authError,
    );
    redirect("/login");
  }

  console.log(
    "Server-side: [/onboarding/finish] Authenticated user ID verified:",
    user.id,
  );

  console.log(
    "Server-side: [/onboarding/finish] Triggering get_personalised_jobs RPC with user ID...",
  );
  const { data: matchedRows, error: rpcError } = await (supabase as any).rpc(
    "get_eligible_jobs_mvp",
    {
      p_user_id: user.id,
    },
  );

  if (rpcError) {
    console.error(
      "Server-side: [/onboarding/finish] RPC get_personalised_jobs returned error:",
      rpcError,
    );
  } else {
    console.log(
      "Server-side: [/onboarding/finish] RPC get_personalised_jobs returned row count:",
      matchedRows?.length,
    );
  }

  const matchedCards: FinishJobCard[] = [];

  if (!rpcError && matchedRows && matchedRows.length > 0) {
    const jobIds = (matchedRows as any[]).map((r: any) => r.id);

    const { data: detailedJobs, error: dbError } = await supabase
      .from("jobs")
      .select(
        `
        id,
        title,
        salary_min,
        salary_max,
        departments (
          name,
          image_url
        ),
        states (
          name
        )
      `,
      )
      .in("id", jobIds);

    if (dbError) {
      console.error(
        "Server-side: [/onboarding/finish] Failed to fetch job details from database:",
        dbError,
      );
    }

    (matchedRows as any[]).forEach((r: any) => {
      const details = detailedJobs?.find((j) => j.id === r.id);
      const salaryMin = details?.salary_min;
      const salaryMax = details?.salary_max;

      let salaryStr = "Competitive Salary";

      if (salaryMin != null && salaryMax != null) {
        salaryStr = `₹${salaryMin.toLocaleString("en-IN")} - ₹${salaryMax.toLocaleString("en-IN")}`;
      } else if (salaryMin != null) {
        salaryStr = `₹${salaryMin.toLocaleString("en-IN")}`;
      }

      const dept = details?.departments;
      const deptData = Array.isArray(dept) ? dept[0] : dept;
      const score = Number(r.total_relevance_score ?? 0);

      const stateName = Array.isArray(details?.states)
        ? details?.states[0]?.name
        : details?.states?.name;

      matchedCards.push({
        id: r.id,
        title: details?.title ?? r.title ?? "",
        roleName: r.role_name ?? undefined,
        salary: salaryStr,
        company: deptData?.name ?? "Government Department",
        match: Number.isFinite(score) ? String(Math.round(score)) : "0",
        location: stateName ?? "All India",
        jobType: r.job_origin === "state" ? "State Govt" : "Central Govt",
        logo: deptData?.image_url ?? "",
      });
    });
  }

  return <FinishClient initialCards={matchedCards} />;
}
