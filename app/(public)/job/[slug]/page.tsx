export const dynamicParams = true;
export const revalidate = 86400;

import { Metadata } from "next";
import { notFound } from "next/navigation";
import { cache } from "react";

import JobDetails from "@/components/public/jobs/JobDetails";
import { fetchJobBySlug } from "@/lib/jobs/job-detail";
import { JobPageProps, StateKey } from "@/types/job";
import { generateExcerpt } from "@/lib/seo/seo";
import { getStateName, mapQualificationToGoogleEnum } from "@/utils/helpers";
import AdBanner from "@/components/public/banner/AdBanner";
import { getJobSlugs } from "@/lib/jobs/jobs";
import { stripHtmlToText } from "@/utils/html";

const getJob = cache(async (slug: string) => {
  return fetchJobBySlug({ slug });
});

export async function generateStaticParams() {
  const slugs = await getJobSlugs();

  return slugs.map((slug) => ({ slug }));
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

export default async function JobDetailPage({
  params,
  searchParams,
}: JobPageProps) {
  const { slug } = await params;
  const searchParamsResolved = searchParams ? await searchParams : undefined;
  const roleName = searchParamsResolved?.role || undefined;

  const job = await getJob(slug);

  if (!job) notFound();

  // Schema for Google Jobs
  const postedDate = new Date(job.createdAt).toISOString();
  const expiryDate = job.lastDate
    ? new Date(job.lastDate).toISOString()
    : new Date("2099-12-31").toISOString();
  const isPanIndia = job.state === "all";
  const stateName = getStateName(job.state as StateKey) ?? job.state;
  const mappedCredential = mapQualificationToGoogleEnum(job.minQualification);
  const cleanDescription = stripHtmlToText(job.description);
  const hasVisibleSalary = Boolean(job.salaryMin && job.salaryMax);

  const jsonLd = {
    "@context": "https://schema.org/",
    "@type": "JobPosting",
    title: job.title,
    description: cleanDescription,
    url: `https://necareerhub.in/job/${job.slug}`,
    datePosted: postedDate,
    validThrough: expiryDate,

    employmentType:
      job.category === "Government" ? "FULL_TIME" : ["FULL_TIME", "CONTRACTOR"],

    hiringOrganization: {
      "@type": "Organization",
      name: job.departmentName,
      ...(job.sourceWebsite ? { sameAs: job.sourceWebsite } : {}),
      ...(job.departmentLogo ? { logo: job.departmentLogo } : {}),
    },
    ...(isPanIndia
      ? {
          jobLocationType: "TELECOMMUTE",
          applicantLocationRequirements: {
            "@type": "Country",
            name: "India",
          },
        }
      : {
          jobLocation: {
            "@type": "Place",
            address: {
              "@type": "PostalAddress",
              addressRegion: stateName,
              addressCountry: "IN",
            },
          },
        }),
    ...(hasVisibleSalary
      ? {
          baseSalary: {
            "@type": "MonetaryAmount",
            currency: "INR",
            value: {
              "@type": "QuantitativeValue",
              minValue: job.salaryMin,
              maxValue: job.salaryMax,
              unitText: "MONTH",
            },
          },
        }
      : {}),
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
    <main>
      <script
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        type="application/ld+json"
      />
      <JobDetails
        isLoggedIn={false}
        job={{ ...job, roleName, isSaved: false }}
      />
      <div className="mt-5 md:mb-10 min-h-[280px] w-full block overflow-hidden">
        <AdBanner key={`${slug}-bottom`} />
      </div>
    </main>
  );
}
