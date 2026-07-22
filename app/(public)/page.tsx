export const revalidate = 7200;

import BrowseByStates from "@/components/public/brose-states/BrowseByStates";
import FloatingCTAClient from "@/components/public/cta/FloatingCTAClient";
import Hero from "@/components/public/hero/Hero";
import JobsLayout from "@/components/public/jobs/JobsLayout";

export default async function Home() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebSite",
        "@id": "https://necareerhub.in/#website",
        url: "https://necareerhub.in",
        name: "NE Career Hub",
        description:
          "Find latest govt and PSU job vacancies across North East India with NE Career Hub. Browse Assam and other NE state job notifications by category, qualification, and deadline.",
        publisher: {
          "@id": "https://necareerhub.in/#organization",
        },
        inLanguage: "en-US",
      },
      {
        "@type": "Organization",
        "@id": "https://necareerhub.in/#organization",
        name: "NE Career Hub",
        url: "https://necareerhub.in",
        logo: {
          "@type": "ImageObject",
          "@id": "https://necareerhub.in/#logo",
          url: "https://necareerhub.in/logo-512.png",
          caption: "NE Career Hub Logo",
        },
        image: {
          "@id": "https://necareerhub.in/#logo",
        },
        description:
          "Discover active government and PSU job notifications across Northeast India.",
      },
    ],
  };

  return (
    <>
      <script
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        type="application/ld+json"
      />
      <Hero />
      <JobsLayout />
      <BrowseByStates />
      <FloatingCTAClient />
    </>
  );
}
