import CreateJobForm from "@/components/admin/CreateJobForm/CreateJobForm";
import PageHeader from "@/components/admin/CreateJobForm/PageHeader";
import { fetchDepartmentOptions } from "@/lib/departments/departments";

export default async function CreateJobPage() {
  const departments = await fetchDepartmentOptions();

  return (
    <div className="space-y-10">
      <PageHeader />
      <CreateJobForm departmentOptions={departments} />
    </div>
  );
}
