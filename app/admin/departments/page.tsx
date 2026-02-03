import { Button } from "@heroui/button";
import Link from "next/link";

const departments = [
  {
    name: "Staff Selection Commission",
  },
  {
    name: "Assam Public Service Commission",
  },
  {
    name: "Indian Railways Recruitment Board",
  },
  {
    name: "Public Works Department",
  },
  {
    name: "Health & Family Welfare Department",
  },
  {
    name: "Education Department, Government of Assam",
  },
];

export default function DepartmentsPage() {
  return (
    <div className="space-y-10">
      {/* Header */}
      <div className="flex items-start justify-between">
        <div>
          <h1 className="text-4xl font-bold tracking-tight">All Departments</h1>
        </div>

        <Button
          as={Link}
          color="primary"
          href="/admin/departments/new"
          startContent={<span className="text-lg">+</span>}
        >
          Create Department
        </Button>
      </div>

      {/* Department Grid */}
      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
        {departments.map((dept, index) => (
          <Link
            key={index}
            href="#"
            className="group relative rounded-2xl border border-divider bg-background p-6 transition hover:border-primary"
          >
            {/* Logo placeholder */}
            <div className="mb-6 flex h-12 w-12 items-center justify-center rounded-xl bg-default-200 text-default-600">
              <span className="text-lg font-semibold">
                {dept.name.charAt(0)}
              </span>
            </div>

            {/* Department name */}
            <h3 className="text-lg font-semibold leading-snug line-clamp-3">
              {dept.name}
            </h3>

            {/* Subtle hover hint */}
            <span className="pointer-events-none absolute inset-0 rounded-2xl ring-1 ring-transparent group-hover:ring-primary/20" />
          </Link>
        ))}
      </div>
    </div>
  );
}
