import { NextResponse } from "next/server";

import { createServiceClient } from "@/lib/supabase/service";

export const revalidate = 21600;

function escapeXml(unsafe: string): string {
  return unsafe.replace(/[<>&'"]/g, (c) => {
    switch (c) {
      case "<":
        return "&lt;";
      case ">":
        return "&gt;";
      case "&":
        return "&amp;";
      case "'":
        return "&apos;";
      case '"':
        return "&quot;";
      default:
        return c;
    }
  });
}

export async function GET() {
  try {
    const supabase = createServiceClient();

    // Fetch latest 50 active jobs
    const { data: jobs, error } = await supabase
      .from("jobs")
      .select(
        `
        slug,
        title,
        overview,
        created_at,
        departments (
          name
        )
      `,
      )
      .eq("is_active", true)
      .order("created_at", { ascending: false })
      .limit(50);

    if (error) {
      console.error("Error fetching jobs for RSS feed:", error);

      return new NextResponse("Error generating feed", { status: 500 });
    }

    const siteUrl =
      process.env.NEXT_PUBLIC_SITE_URL || "https://necareerhub.in";
    const lastBuildDate = new Date().toUTCString();

    let itemsXml = "";

    if (jobs) {
      for (const job of jobs) {
        // Resolve department relations
        const dept = Array.isArray(job.departments)
          ? job.departments[0]
          : job.departments;
        const deptName = dept?.name ? ` [${dept.name}]` : "";

        const title = escapeXml(`${job.title}${deptName}`);
        const link = `${siteUrl}/job/${job.slug}`;
        const pubDate = new Date(job.created_at).toUTCString();
        const overview = job.overview || "Latest job vacancy notification.";

        itemsXml += `
    <item>
      <title>${title}</title>
      <link>${link}</link>
      <guid>${link}</guid>
      <pubDate>${pubDate}</pubDate>
      <description><![CDATA[${overview}]]></description>
    </item>`;
      }
    }

    const xml = `<?xml version="1.0" encoding="UTF-8" ?>
<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom">
  <channel>
    <title>NE Career Hub - Latest Government &amp; PSU Jobs</title>
    <link>${siteUrl}</link>
    <description>Find latest govt and PSU jobs across North East India. Browse Assam and other NE state job notifications by category, qualification, and deadline.</description>
    <language>en-in</language>
    <lastBuildDate>${lastBuildDate}</lastBuildDate>
    <atom:link href="${siteUrl}/feed.xml" rel="self" type="application/rss+xml" />
    ${itemsXml.trim()}
  </channel>
</rss>`;

    return new NextResponse(xml, {
      headers: {
        "Content-Type": "application/xml; charset=utf-8",
        "Cache-Control": "public, s-maxage=21600, stale-while-revalidate=43200",
      },
    });
  } catch (err) {
    console.error("RSS feed generation exception:", err);

    return new NextResponse("Internal Server Error", { status: 500 });
  }
}
