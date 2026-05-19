import { Button } from "@heroui/button";

import JobList from "@/components/admin/JobList";

export default function JobsPage() {
  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-start justify-between">
        <div>
          <h1 className="text-4xl font-bold tracking-tight">All Jobs</h1>
        </div>

        <Button
          as="a"
          className="font-bold"
          color="secondary"
          href="/admin/jobs/new"
          startContent={<span className="text-lg">+</span>}
        >
          Add Job Posting
        </Button>
      </div>

      <JobList />
    </div>
  );
}
