import { Input } from "@heroui/input";

import SearchableSelect from "@/components/heroui/SearchableSelect";

interface JobDetailsSectionProps {
  departmentOptions: Array<{ key: string; label: string }>;
}

export default function JobDetailsSection({
  departmentOptions,
}: JobDetailsSectionProps) {
  return (
    <div className="rounded-2xl border border-divider bg-background p-6 space-y-4">
      <h2 className="text-xl font-semibold">Job Details</h2>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <Input isRequired label="Job Title" />
        <SearchableSelect
          isRequired
          helperLinkHref="/admin/departments/new"
          helperLinkText="Add a new department"
          helperText="Can't find the department?"
          label="Department"
          options={departmentOptions}
          placeholder="Search department"
        />
        <Input isRequired label="Application Fee" type="number" />
        <Input isRequired label="Last Date" type="date" />
        <Input label="Source Website" />
        <Input isRequired label="Keywords (separated by comma)" />
        <Input isRequired className="md:col-span-2" label="Overview" />
      </div>
    </div>
  );
}
