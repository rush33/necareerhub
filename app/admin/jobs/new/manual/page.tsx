import CreateJobForm from "@/components/admin/CreateJobForm/CreateJobForm";
import PageHeader from "@/components/admin/CreateJobForm/PageHeader";
import { fetchDepartmentOptions } from "@/lib/departments/departments";
import {
  fetchMasterSectors,
  fetchMasterQualificationLevels,
  fetchMasterDegrees,
  fetchMasterSpecializations,
  fetchMasterFunctionalAreas,
  fetchMasterCertifications,
} from "@/lib/jobs/master";

export default async function CreateJobManualPage() {
  const departments = await fetchDepartmentOptions();
  const [
    sectors,
    qualificationLevels,
    degrees,
    specializations,
    functionalAreas,
    certifications,
  ] = await Promise.all([
    fetchMasterSectors(),
    fetchMasterQualificationLevels(),
    fetchMasterDegrees(),
    fetchMasterSpecializations(),
    fetchMasterFunctionalAreas(),
    fetchMasterCertifications(),
  ]);

  return (
    <div className="space-y-10">
      <PageHeader />
      <CreateJobForm
        certifications={certifications}
        degrees={degrees}
        departmentOptions={departments}
        functionalAreas={functionalAreas}
        qualificationLevels={qualificationLevels}
        sectors={sectors}
        specializations={specializations}
      />
    </div>
  );
}
