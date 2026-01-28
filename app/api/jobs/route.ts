import { createServerSupabaseClient } from "@/utils/supabase/server";
import { NextResponse } from "next/server";

export async function GET(req: Request) {
  const supabase = await createServerSupabaseClient();

  const { searchParams } = new URL(req.url);

  const search = searchParams.get("search");
  const state = searchParams.get("state");
  const category = searchParams.get("category");
  const qualification = searchParams.get("qualification");

  let query = supabase
    .from("jobs")
    .select(
      `
      id,
      title,
      category,
      last_date,
      keywords,
      created_at,
      is_active,
      departments (
         name,
        image_url 
      )
    `,
    )
    .eq("is_active", true)
    .order("created_at", { ascending: false });

  // 🔍 SEARCH: job title OR department name (case-insensitive)
  if (search) {
    const s = search.toLowerCase();

    query = query.or(
      [
        `title.ilike.%${s}%`,
        // `overview.ilike.%${s}%`,
        `keywords.cs.{${s}}`,
      ].join(","),
    );
  }

  // 🎯 FILTERS (normalized, lowercase)
  if (state) {
    query = query.eq("state", state.toLowerCase());
  }

  if (category) {
    query = query.eq("sub_category", category.toLowerCase());
  }

  if (qualification) {
    query = query.eq("min_qualification", qualification.toLowerCase());
  }

  const { data, error } = await query;

  if (error) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }

  return NextResponse.json({ jobs: data });
}
