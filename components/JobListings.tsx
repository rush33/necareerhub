import { Input } from "@heroui/input";
import JobCard from "./JobCard";
import type { JobCardProps } from "@/types/job";
import { Kbd } from "@heroui/kbd";
import { SearchIcon } from "./icons";
import { JobListingProps } from "@/types/job";

export const jobs: JobCardProps[] = [
  {
    id: "aai-je-2026",
    title: "Junior Engineer (Civil)",
    organization: "Airports Authority of India",
    category: "PSU",
    lastDate: "25 Jan 2026",
    lastUpdated: "2 days ago",
    logoSrc: "/AAI.png",
  },
  {
    id: "ongc-apprentice-2026",
    title: "Graduate Apprentice",
    organization: "ONGC",
    category: "PSU",
    lastDate: "30 Jan 2026",
    lastUpdated: "1 day ago",
    logoSrc: "/ONGC.png",
  },
];

const JobListings = ({ title }: JobListingProps) => {
  const searchInput = (
    <Input
      aria-label="Search"
      classNames={{
        inputWrapper: "bg-default-100",
        input: "text-sm",
      }}
      labelPlacement="outside"
      placeholder="Search for jobs..."
      startContent={
        <SearchIcon className="text-base text-default-400 pointer-events-none flex-shrink-0" />
      }
      type="search"
    />
  );

  return (
    <section id="alljobs" className="w-full py-16 ">
      <div className="max-w-5xl mx-auto px-2 lg:px-8">
        <div className="mb-8">
          <h2 className="text-2xl font-semibold text-foreground">{title}</h2>
          <p className="text-sm text-default-600 mt-1">
            Fetched from official notifications
          </p>
        </div>

        {searchInput}
        {/* <NavbarItem className="hidden lg:flex"></NavbarItem> */}

        {jobs.map((job) => (
          <JobCard key={job.id} {...job} onSave={() => {}} />
        ))}
      </div>
    </section>
  );
};

export default JobListings;
