import { Input } from "@heroui/input";
import JobCard from "./JobCard";
import { SearchIcon } from "./icons";
import { JobListingProps } from "@/types/job";

const JobListings = ({ title, jobs }: JobListingProps) => {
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

  if (jobs.length === 0) {
    return (
      <section>
        <h2>{title}</h2>
        <p>No jobs available right now.</p>
      </section>
    );
  }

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
          <JobCard key={job.id} {...job} />
        ))}
      </div>
    </section>
  );
};

export default JobListings;
