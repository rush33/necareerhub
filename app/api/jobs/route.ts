import { NextResponse } from "next/server";

import { queryJobs } from "@/lib/jobs/queryJobs";
import { createServerSupabaseClient } from "@/utils/supabase/server";

export async function GET(req: Request) {
  const supabase = await createServerSupabaseClient();
  const { searchParams } = new URL(req.url);

  // console.log("queryJobs params:", searchParams);
  const query = queryJobs(supabase, {
    q: searchParams.get("search") || undefined,
    state: searchParams.get("state") || undefined,
    category: searchParams.get("category") || undefined,
    qualification: searchParams.get("qualification") || undefined,
  });

  const { data, error } = await query;

  if (error) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }

  return NextResponse.json({ jobs: data });
}
