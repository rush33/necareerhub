import PageHeader from "@/components/admin/CreateJobForm/PageHeader";
import JobDetailsSection from "@/components/admin/CreateJobForm/JobDetailsSection";
import JobClassificationSection from "@/components/admin/CreateJobForm/JobClassificationSection";
import FormFooter from "@/components/admin/CreateJobForm/FormFooter";
import { fetchDepartmentOptions } from "@/lib/departments/departments";
import JobNotificationSection from "@/components/admin/CreateJobForm/JobNotificationSection";
import AdvertisementUrlsSection from "@/components/admin/CreateJobForm/ApplyUrlsSection";

import { createJobPosting } from "./actions";

export default async function CreateJobPage() {
  const departments = await fetchDepartmentOptions();

  return (
    <div className="space-y-10">
      <PageHeader />

      <form action={createJobPosting}>
        <JobDetailsSection departmentOptions={departments} />

        <JobClassificationSection />

        <AdvertisementUrlsSection />

        <JobNotificationSection />

        <FormFooter />
      </form>
    </div>
  );
}
