import { Metadata } from "next";
import { redirect } from "next/navigation";
import Link from "next/link";
import { Button } from "@heroui/button";
import { Card } from "@heroui/card";
import { LuMapPin, LuSearch } from "react-icons/lu";
import { FaTelegram, FaWhatsapp } from "react-icons/fa";

import MatchedJobCard from "@/components/public/jobs/MatchedJobCard";
import { createServerSupabaseClient } from "@/lib/supabase/server";
import { mapToJobCardWithAuth } from "@/lib/jobs/mappers";
import { DbJobCardRow } from "@/types/db";
import { STATES } from "@/lib/constants/states";
import { TELEGRAM_LINK, WHATSAPP_LINK } from "@/lib/constants/constants";

export const metadata: Metadata = {
  title: "Jobs For You",
  robots: {
    index: false,
    follow: false,
  },
};

export default async function JobsForYouPage() {
  type PersonalisedJobRow = {
    id: string;
    total_relevance_score: number;
    match_tier?: number | null;
    role_name?: string | null;
  };

  const supabase = await createServerSupabaseClient();

  const {
    data: { user },
    error: authError,
  } = await supabase.auth.getUser();

  if (authError || !user) {
    redirect("/login");
  }

  // 1. Fetch matched job IDs, relevance scores and user profile details in parallel
  const [profileResult, rpcResult] = await Promise.all([
    supabase.from("profiles").select("*").eq("id", user.id).maybeSingle(),
    supabase.rpc("get_eligible_jobs_mvp" as any, { p_user_id: user.id }),
  ]);

  const profile = profileResult?.data;
  const userName = profile?.name || user.email?.split("@")[0] || "Candidate";
  const userState = STATES.find((s) => s.id === profile?.state_id);

  const { data: matchedRows, error: rpcError } = rpcResult;
  const matchedRowsTyped = (matchedRows ?? []) as PersonalisedJobRow[];

  // 2. Beautiful Transparent Empty State when no matches found
  if (rpcError || matchedRowsTyped.length === 0) {
    return (
      <div className="mx-auto md:px-8 space-y-8">
        {/* Personalised Welcome Banner */}
        <div className="max-w-3xl mx-auto relative overflow-hidden rounded-[28px] bg-slate-50/50 dark:bg-white/[0.02] p-6 md:p-8 border border-slate-200 dark:border-white/20 shadow-lg backdrop-blur-md text-center">
          <h1 className="text-xl md:text-3xl font-bold tracking-tight text-slate-900 dark:text-white">
            No exact matches right now for{" "}
            <span className="text-[#9d31bd] dark:text-[#dca0f2]">
              {userName}
            </span>
          </h1>
          <p className="text-slate-600 dark:text-slate-400 text-sm md:text-base leading-relaxed mt-2 max-w-lg mx-auto">
            We checked your qualification, age, and state against every open
            posting — nothing matches exactly today. New jobs get added daily,
            so it&apos;s worth checking back.
          </p>
        </div>

        {/* Empty State Card */}
        <Card className="rounded-[28px] border border-slate-200/80 bg-white p-8 md:p-12 shadow-[0_8px_30px_rgba(15,23,42,0.04)] dark:border-white/10 dark:bg-[#151124] text-center max-w-3xl mx-auto space-y-6">
          <span className="text-6xl block animate-bounce">💼</span>
          <div className="space-y-2">
            <p className="text-xl font-bold tracking-tight text-slate-800 dark:text-[#ece9ff]">
              Let&apos;s build your matching feed!
            </p>
            <p className="text-sm md:text-base text-slate-500 dark:text-slate-400 mt-2 max-w-md mx-auto leading-relaxed">
              Add more qualifications, certificates to your profile to get more
              eligible jobs
            </p>
          </div>

          <div className="flex flex-col sm:flex-row gap-3 justify-center pt-2">
            <Button
              as="a"
              className="font-bold rounded-2xl px-6 py-3 shadow-lg shadow-[#9d31bd]/20 dark:shadow-[#e79cff]/20 transition-all duration-200"
              color="primary"
              href="/profile"
            >
              Add Qualifications
            </Button>
            <Button
              as="a"
              className="bg-slate-100 hover:bg-slate-200 text-slate-700 dark:bg-white/[0.05] dark:hover:bg-white/[0.1] dark:text-[#efeaff] font-bold rounded-2xl px-6 py-3 transition-all duration-200"
              href="/"
            >
              Browse All Jobs
            </Button>
            {/* {profile?.state_id ? (
              <Button
                as="a"
                className="bg-slate-100 hover:bg-slate-200 text-slate-700 dark:bg-white/[0.05] dark:hover:bg-white/[0.1] dark:text-[#efeaff] font-bold rounded-2xl px-6 py-3 transition-all duration-200"
                href="/"
              >
                Browse {getStateNameFromId(profile?.state_id)} Jobs
              </Button>
            ) : (
              <Button
                as="a"
                className="bg-slate-100 hover:bg-slate-200 text-slate-700 dark:bg-white/[0.05] dark:hover:bg-white/[0.1] dark:text-[#efeaff] font-bold rounded-2xl px-6 py-3 transition-all duration-200"
                href="/"
              >
                Browse All Jobs
              </Button>
            )} */}
          </div>
        </Card>

        {/* Browse by State Popular Shortcuts */}
        <div className="p-6 md:p-8 rounded-[28px] bg-slate-50 dark:bg-white/[0.01] border border-slate-100 dark:border-white/20 space-y-4 max-w-3xl mx-auto mb-16">
          <p className="text-xs font-bold uppercase tracking-widest text-center text-slate-400 dark:text-slate-500">
            Or get started by exploring Jobs in:
          </p>
          <div className="flex flex-wrap justify-center gap-2">
            {STATES.map((state) => (
              <Link
                key={state.id}
                className="inline-flex items-center gap-1.5 rounded-full border border-slate-200 bg-white hover:border-[#9d31bd]/30 hover:bg-[#9d31bd]/5 px-4 py-2 text-xs font-bold text-slate-700 hover:text-[#9d31bd] dark:border-white/20 dark:bg-white/[0.02] dark:text-[#c1b5ce] dark:hover:border-[#dca0f2]/30 dark:hover:bg-[#dca0f2]/5 dark:hover:text-white transition-all duration-200 shadow-sm"
                href={`/${state.slug}-govt-jobs`}
              >
                <LuMapPin className="h-3.5 w-3.5 shrink-0" />
                {state.name}
              </Link>
            ))}
          </div>
        </div>
      </div>
    );
  }

  // 3. Fetch full details (departments & saved state) for these specific matched jobs
  const jobIds = matchedRowsTyped.map((r) => r.id);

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

  if (dbError || !jobsData) {
    return (
      <div className="mx-auto max-w-4xl space-y-6 p-4">
        <div className="rounded-2xl border border-red-500/20 bg-red-500/10 p-6 text-red-600 dark:text-red-300">
          Failed to load your matched jobs. Please try again.
        </div>
      </div>
    );
  }

  // 4. Map database job items using the authoritative mapper, sorted purely by relevance score
  const matchedJobsList = jobsData
    .map((j) => {
      const scoreRow = matchedRowsTyped.find((r) => r.id === j.id);
      const score = scoreRow?.total_relevance_score ?? 0;
      const details = j as DbJobCardRow & {
        salary_min?: number | null;
        salary_max?: number | null;
      };
      const salaryMin = details.salary_min;
      const salaryMax = details.salary_max;
      let salary = "Salary not disclosed";

      if (salaryMin != null && salaryMax != null) {
        salary = `₹${salaryMin.toLocaleString("en-IN")} - ₹${salaryMax.toLocaleString("en-IN")}`;
      } else if (salaryMin != null) {
        salary = `₹${salaryMin.toLocaleString("en-IN")}`;
      }

      const roleName = scoreRow?.role_name || undefined;

      return {
        jobCardProps: {
          ...mapToJobCardWithAuth(j, { isLoggedIn: true }),
          roleName,
        },
        score,
        salary,
      };
    })
    .sort((a, b) => b.score - a.score);

  // 5. Dynamic Dashboard Statistics
  const totalMatches = matchedJobsList.length;
  const avgScore =
    totalMatches > 0
      ? Math.round(
          matchedJobsList.reduce((acc, curr) => acc + curr.score, 0) /
            totalMatches,
        )
      : 0;

  // Find the soonest upcoming deadline from active matched jobs
  const upcomingDeadlines = matchedJobsList
    .map((j) => j.jobCardProps.lastDate)
    .filter(Boolean)
    .map((d) => new Date(d))
    .filter((d) => d.getTime() > Date.now())
    .sort((a, b) => a.getTime() - b.getTime());

  const soonestDeadline =
    upcomingDeadlines.length > 0
      ? upcomingDeadlines[0].toLocaleDateString("en-IN", {
          day: "numeric",
          month: "short",
        })
      : "No urgent deadline";

  return (
    <div className="mx-auto pb-16 md:px-8 space-y-10">
      {/* Transparent Personalized Header / Banner */}
      <div className="relative overflow-hidden rounded-[32px] bg-slate-50/50 dark:bg-white/[0.02] p-6 md:p-10 border border-slate-300 dark:border-white/20 backdrop-blur-md">
        <div className="relative flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div className="space-y-2">
            <h1 className="text-[1.875rem] md:text-[2.25rem] leading-tight font-bold tracking-tight text-slate-900 dark:text-white">
              Job Matches for{" "}
              <span className="text-[#9d31bd] dark:text-transparent dark:bg-clip-text dark:bg-gradient-to-r dark:from-[#dca0f2] dark:to-[#f9d4ff]">
                {userName.split(" ")[0]}
              </span>
            </h1>
            <p className="text-slate-600 dark:text-slate-400 text-xs md:text-sm max-w-xl leading-relaxed">
              We&apos;ve analyzed your qualification, age, experience and
              preferred sectors to find these matching vacancies.
            </p>
          </div>

          {/* Stats & Updates column */}
          <div className="flex flex-col md:items-end gap-4 shrink-0 w-full md:w-auto">
            {/* Quick Stats Grid */}
            <div className="grid grid-cols-2 gap-4 w-full md:w-auto">
              <Card className="bg-white/60 dark:bg-white/[0.02] border border-slate-300 dark:border-white/20 shadow-none rounded-[20px] p-4 text-center shrink-0 min-w-[120px] md:min-w-[140px]">
                <span className="text-2xl md:text-3xl font-black text-[#9d31bd] dark:text-[#dca0f2] block">
                  {totalMatches}
                </span>
                <span className="text-[10px] md:text-xs font-bold text-slate-500 dark:text-slate-400 mt-1 block uppercase tracking-wider">
                  Jobs Found
                </span>
              </Card>
              <Card className="bg-white/60 dark:bg-white/[0.02] border border-slate-300 dark:border-white/20 shadow-none rounded-[20px] p-4 text-center shrink-0 min-w-[120px] md:min-w-[140px]">
                <span className="text-sm md:text-base font-black text-amber-600 dark:text-amber-300 block py-1.5 truncate max-w-[85px] md:max-w-[120px] mx-auto">
                  {soonestDeadline}
                </span>
                <span className="text-[10px] md:text-xs font-bold text-slate-500 dark:text-slate-400 mt-1 block uppercase tracking-wider">
                  Next Last Date
                </span>
              </Card>
            </div>

            {/* Get Updates */}
            <div className="text-left md:text-right w-full md:w-auto">
              <div className="inline-flex items-center md:justify-end gap-3 mt-1">
                <p className="text-xs md:text-sm font-semibold text-default-600">
                  Get updates
                </p>
                <a
                  className="flex items-center gap-1.5 text-xs md:text-sm font-medium text-default-600 bg-default-100 hover:bg-default-200 transition-colors px-3 py-1.5 rounded-full"
                  href={WHATSAPP_LINK}
                  rel="noreferrer"
                  target="_blank"
                >
                  <FaWhatsapp className="h-3.5 w-3.5 text-green-500" />
                  WhatsApp
                </a>
                <a
                  className="flex items-center gap-1.5 text-xs md:text-sm font-medium text-default-600 bg-default-100 hover:bg-default-200 transition-colors px-3 py-1.5 rounded-full"
                  href={TELEGRAM_LINK}
                  rel="noreferrer"
                  target="_blank"
                >
                  <FaTelegram className="h-3.5 w-3.5 text-sky-500" />
                  Telegram
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Main content area: 3 columns on desktop */}
      <div className="space-y-6">
        <div className="flex items-center justify-between px-1">
          <h2 className="text-[1.25rem] md:text-[1.5rem] font-bold tracking-tight text-slate-900 dark:text-[#efeaff]">
            Best Opportunities For You
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {matchedJobsList.map((job) => (
            <MatchedJobCard
              key={job.jobCardProps.id}
              job={job.jobCardProps}
              matchScore={job.score}
              salary={job.salary}
            />
          ))}
        </div>
      </div>

      {/* Improved "Explore Beyond Your Matches" Section */}
      <div className="relative mt-12 p-8 md:p-12 overflow-hidden rounded-[32px] bg-slate-50/50 dark:bg-white/[0.02] border border-slate-300 dark:border-white/20">
        <div className="absolute right-0 bottom-0 h-40 w-40 rounded-full bg-purple-500/5 blur-3xl pointer-events-none" />

        <div className="relative max-w-3xl mx-auto text-center space-y-6">
          <div className="inline-flex h-12 w-12 items-center justify-center rounded-full bg-[#9d31bd]/10 dark:bg-[#dca0f2]/10 text-[#9d31bd] dark:text-[#dca0f2]">
            <LuSearch className="h-6 w-6" />
          </div>

          <div className="space-y-2">
            <h3 className="text-[1.125rem] md:text-[1.375rem] font-bold text-slate-900 dark:text-white tracking-tight">
              Explore Other Jobs
            </h3>
            <p className="text-xs md:text-sm text-slate-500 dark:text-[#c1b5ce] max-w-lg mx-auto font-medium leading-relaxed">
              Explore our comprehensive listing of North East government
              vacancies.
            </p>
          </div>

          <div className="pt-2">
            <Button
              as={Link}
              className="bg-slate-900 hover:bg-slate-800 dark:bg-white dark:hover:bg-slate-200 text-white dark:text-slate-900 font-bold rounded-2xl px-8 py-4 shadow-lg transition-all duration-300"
              href="/"
            >
              View All Jobs →
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}
