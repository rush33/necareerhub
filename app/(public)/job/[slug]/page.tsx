export const revalidate = 86400;
export const dynamicParams = true;

import { Metadata } from "next";
import { notFound } from "next/navigation";
import { Suspense, cache } from "react";

import JobDetails from "@/components/public/jobs/JobDetails";
import { fetchJobBySlug } from "@/lib/jobs/jobs";
import { JobPageProps, StateKey } from "@/types/job";
import { createServerSupabaseClient } from "@/lib/supabase/server";
import { generateExcerpt } from "@/lib/seo/seo";
import { getLocations, mapQualificationToGoogleEnum } from "@/utils/helpers";
import { Location } from "@/types/job";
import UserJobActions from "@/app/(public)/job/[slug]/UserJobActions";
import { createAdminSupabaseClient } from "@/lib/supabase/admin";

const getJob = cache(async (slug: string) => {
  return fetchJobBySlug({ slug });
});

export async function generateStaticParams() {
  const supabase = createAdminSupabaseClient();
  const { data } = await supabase
    .from("jobs")
    .select("slug")
    .eq("is_active", true)
    .order("created_at", { ascending: false })
    .limit(200);

  return (data ?? []).map((job) => ({
    slug: job.slug,
  }));
}

export async function generateMetadata({
  params,
}: JobPageProps): Promise<Metadata> {
  const { slug } = await params;

  const job = await getJob(slug);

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

  const jobPromise = getJob(slug);
  const userPromise = supabase.auth.getUser();

  const [job, userResult] = await Promise.all([jobPromise, userPromise]);

  if (!job) notFound();

  const user = userResult.data.user;

  // Schema for Google Jobs
  const postedDate = new Date(job.createdAt).toISOString();
  const expiryDate = job.lastDate
    ? new Date(job.lastDate).toISOString()
    : new Date(Date.now() + 30 * 24 * 60 * 60 * 1000).toISOString();
  const locations = getLocations(job.state as StateKey | "all");
  const jobLocations = locations.map((location: Location) => ({
    "@type": "Place",
    address: {
      "@type": "PostalAddress",
      streetAddress: "Government Office",
      addressLocality: location.city,
      addressRegion: location.state,
      postalCode: location.postalCode,
      addressCountry: "IN",
    },
  }));

  const mappedCredential = mapQualificationToGoogleEnum(job.minQualification);

  const jsonLd = {
    "@context": "https://schema.org/",
    "@type": "JobPosting",
    title: job.title,
    description: job.overview,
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
    jobLocation: jobLocations,
    baseSalary: {
      "@type": "MonetaryAmount",
      currency: "INR",
      value: {
        "@type": "QuantitativeValue",
        minValue: job.salaryMin || 18000,
        maxValue: job.salaryMax || job.salaryMin || 200000,
        unitText: "MONTH",
      },
    },
    ...(mappedCredential
      ? {
          educationRequirements: {
            "@type": "EducationalOccupationalCredential",
            credentialCategory: mappedCredential,
          },
        }
      : {}),
  };

  return (
    <>
      <script
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        type="application/ld+json"
      />
      <JobDetails
        isLoggedIn={!!user}
        job={{ ...job, isSaved: false }}
        mobileSaveAction={
          <Suspense fallback={<div className="h-10" />}>
            <UserJobActions isMobile jobId={job.id} />
          </Suspense>
        }
        saveAction={
          <Suspense fallback={<div className="h-10" />}>
            <UserJobActions jobId={job.id} />
          </Suspense>
        }
      />
    </>
  );
}
