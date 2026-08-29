import { Button } from "@heroui/button";
import { Suspense } from "react";

import JobList from "@/components/admin/JobList";
import { createServerSupabaseClient } from "@/lib/supabase/server";
import { mapToJobCardWithAuth } from "@/lib/jobs/mappers";

export default async function JobsPage() {
  const supabase = await createServerSupabaseClient();

  const { data, error } = await supabase
    .from("jobs")
    .select(
      `
      id,
      slug,
      title,
      category,
      states (
        name
      ),
      last_date,
      created_at,
      is_active,
      departments (
        name,
        image_url
      )
    `,
    )
    .order("created_at", { ascending: false });

  if (error) {
    // eslint-disable-next-line no-console
    console.error("Error fetching jobs for admin:", error);
  }

  const jobs = (data || []).map((job) =>
    mapToJobCardWithAuth(job as any, { isLoggedIn: false }),
  );

  return (
    <Suspense
      fallback={<div className="text-center py-10">Loading jobs...</div>}
    >
      <div className="space-y-6">
        {/* Header */}
        <div className="flex items-start justify-between">
          <div>
            <h1 className="text-4xl font-bold tracking-tight">All Jobs</h1>
          </div>

          <Button
            as="a"
            className="font-bold"
            color="secondary"
            href="/admin/jobs/new"
            startContent={<span className="text-lg">+</span>}
          >
            Add Job Posting
          </Button>
        </div>

        <JobList initialJobs={jobs} />
      </div>
    </Suspense>
  );
}
