import { Button } from "@heroui/button";
import Link from "next/link";
import { Suspense } from "react";

import { fetchDepartments } from "@/lib/departments/departments";
import DepartmentCard from "@/components/admin/CreateDepartmentForm/DepartmentCard";

import DepartmentsPageClientWrapper from "./DepartmentsPageClientWrapper";

export default async function DepartmentsPage() {
  const departments = await fetchDepartments();

  return (
    <Suspense>
      <DepartmentsPageClientWrapper>
        <div className="space-y-10">
          <div className="flex items-start justify-between">
            <div>
              <h1 className="text-4xl font-bold tracking-tight">
                All Departments
              </h1>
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

          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {departments.map((dept, index) => (
              <DepartmentCard
                key={index}
                id={dept.id}
                image_url={dept.image_url}
                name={dept.name}
              />
            ))}
          </div>
        </div>
      </DepartmentsPageClientWrapper>
    </Suspense>
  );
}
