export const revalidate = 300;

import { Metadata } from "next";

import JobDetails from "@/components/public/jobs/JobDetails";
import { fetchJobBySlug } from "@/lib/jobs/jobs";
import { JobPageProps } from "@/types/job";
import NotFound from "@/components/public/not-found/NotFound";
import { createServerSupabaseClient } from "@/lib/supabase/server";
import { generateExcerpt } from "@/lib/seo/seo";

export async function generateMetadata({
  params,
}: JobPageProps): Promise<Metadata> {
  const { slug } = await params;
  const job = await fetchJobBySlug({ slug });

  if (!job) return { title: "Job Not Found" };

  const description = generateExcerpt(job.overview);

  const url = `https://necareerhub.vercel.app/job/${slug}`;
  const image = `${url}/opengraph-image`;

  return {
    title: job.title,
    description,

    openGraph: {
      title: job.title,
      description,
      url,
      type: "website",
      images: [{ url: image }],
    },

    twitter: {
      card: "summary_large_image",
      title: job.title,
      description,
      images: [image],
    },
  };
}

export default async function JobDetailPage({ params }: JobPageProps) {
  const { slug } = await params;
  const supabase = await createServerSupabaseClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  const job = await fetchJobBySlug({ slug });

  if (!job) return <NotFound label="Job" />;

  return <JobDetails isLoggedIn={!!user} job={job} />;
}
