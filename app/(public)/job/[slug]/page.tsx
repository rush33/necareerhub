export const revalidate = 300;

import { Metadata } from "next";
import { notFound } from "next/navigation";

import JobDetails from "@/components/public/jobs/JobDetails";
import { fetchJobBySlug } from "@/lib/jobs/jobs";
import { JobPageProps } from "@/types/job";
import { createServerSupabaseClient } from "@/lib/supabase/server";
import { generateExcerpt } from "@/lib/seo/seo";
import { mapQualificationToGoogleEnum } from "@/utils/helpers";

export async function generateMetadata({
  params,
}: JobPageProps): Promise<Metadata> {
  const { slug } = await params;
  const job = await fetchJobBySlug({ slug });

  if (!job) return { title: "Job Not Found" };

  const description = generateExcerpt(job.overview);

  return {
    title: job.title,
    description,
    openGraph: {
      title: job.title,
      description,
      url: `/job/${slug}`,
      type: "website",
    },
    alternates: {
      canonical: `/job/${slug}`,
    },
    twitter: {
      card: "summary_large_image",
      title: job.title,
      description,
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

  if (!job) notFound();

  // Schema for Google Jobs
  const postedDate = new Date(job.createdAt).toISOString();
  const expiryDate = job.lastDate
    ? new Date(job.lastDate).toISOString()
    : new Date(Date.now() + 30 * 24 * 60 * 60 * 1000).toISOString();
  const jsonLd = {
    "@context": "https://schema.org/",
    "@type": "JobPosting",
    title: job.title,
    description: job.description,
    url: `https://necareerhub.in/job/${job.slug}`,
    datePosted: postedDate,
    validThrough: expiryDate,

    employmentType:
      job.category === "Government" ? "FULL_TIME" : ["FULL_TIME", "CONTRACTOR"],

    hiringOrganization: {
      "@type": "Organization",
      name: job.departmentName,
      sameAs: job.sourceWebsite,
      logo: job.departmentLogo,
    },
    jobLocation: {
      "@type": "Place",
      address: {
        "@type": "PostalAddress",
        addressRegion: job.state,
        addressCountry: "IN",
      },
    },
    educationRequirements: {
      "@type": "EducationalOccupationalCredential",
      credentialCategory: mapQualificationToGoogleEnum(job.minQualification),
    },
    applyUrl: job.applyUrl,
  };

  return (
    <>
      <script
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        type="application/ld+json"
      />
      <JobDetails isLoggedIn={!!user} job={job} />
    </>
  );
}
