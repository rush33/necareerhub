import { useMemo } from "react";
import { useDisclosure } from "@heroui/modal";
import { LuPencil } from "react-icons/lu";

import { useEligibleJobs } from "@/components/eligible-jobs/EligibleJobsProvider";
import {
  ProfileSection,
  ProfileRowButton,
} from "@/components/profile/ProfileSection";
import ProfileCompletenessCard from "@/components/profile/ProfileCompletenessCard";
import ProfileStats from "@/components/profile/ProfileStats";
import PersonalDetailsModal from "@/components/profile/PersonalDetailsModal";
import EducationModal from "@/components/profile/EducationModal";
import PreferencesModal from "@/components/profile/PreferencesModal";
import AlertsModal from "@/components/profile/AlertsModal";
import {
  CertificationObj,
  CategoryObj,
  DegreeObj,
  FunctionalAreaObj,
  LevelObj,
  SectorObj,
  SpecializationObj,
  StateObj,
  UserQualInput,
} from "@/types/profile";

type Props = {
  userId: string;
  profile: any;
  setProfile: (profile: any) => void;
  qualifications: UserQualInput[];
  setQualifications: (qualifications: UserQualInput[]) => void;
  experience: any;
  setExperience: (experience: any) => void;
  preferences: any;
  setPreferences: (preferences: any) => void;
  savedJobsCount: number;
  examsTrackedCount: number;
  masterStates: StateObj[];
  masterCategories: CategoryObj[];
  masterLevels: LevelObj[];
  masterDegrees: DegreeObj[];
  masterSpecializations: SpecializationObj[];
  masterCertifications: CertificationObj[];
  masterSectors: SectorObj[];
  masterFunctionalAreas: FunctionalAreaObj[];
};

export default function ProfilePageContent({
  userId,
  profile,
  setProfile,
  qualifications,
  setQualifications,
  experience,
  setExperience,
  preferences,
  setPreferences,
  savedJobsCount,
  examsTrackedCount,
  masterStates,
  masterCategories,
  masterLevels,
  masterDegrees,
  masterSpecializations,
  masterCertifications,
  masterSectors,
  masterFunctionalAreas,
}: Props) {
  const { eligibleJobsCount } = useEligibleJobs();
  const personalModal = useDisclosure();
  const educationModal = useDisclosure();
  const preferencesModal = useDisclosure();
  const alertsModal = useDisclosure();

  const selectedStateName = useMemo(
    () =>
      !profile?.state_id
        ? "Not set"
        : (masterStates.find((state) => state.id === profile.state_id)?.name ??
          "Not set"),
    [masterStates, profile?.state_id],
  );
  const selectedCategoryCode = useMemo(
    () =>
      !profile?.category_id
        ? "Not set"
        : (masterCategories.find(
            (category) => category.id === profile.category_id,
          )?.name ?? "Not set"),
    [masterCategories, profile?.category_id],
  );
  const formattedDob = useMemo(() => {
    if (!profile?.date_of_birth) return "Not set";
    const date = new Date(profile.date_of_birth);

    return Number.isNaN(date.getTime())
      ? "Not set"
      : date.toLocaleDateString("en-IN", {
          day: "numeric",
          month: "long",
          year: "numeric",
        });
  }, [profile?.date_of_birth]);
  const formattedQuals = useMemo(() => {
    if (!qualifications.length) return "Not set";

    return qualifications
      .map((qualification) => {
        const degree =
          masterDegrees.find(
            (item) => String(item.id) === qualification.degreeId,
          )?.name ?? "";
        const specialization = qualification.specializationId
          ? masterSpecializations.find(
              (item) => String(item.id) === qualification.specializationId,
            )?.name
          : "";

        return `${degree}${specialization ? ` (${specialization})` : ""}`;
      })
      .filter(Boolean)
      .join(", ");
  }, [masterDegrees, masterSpecializations, qualifications]);
  const formattedCerts = useMemo(() => {
    const ids = profile?.certification_ids ?? [];

    return ids.length
      ? ids
          .map(
            (id: number) =>
              masterCertifications.find((item) => item.id === id)?.name ?? "",
          )
          .filter(Boolean)
          .join(", ")
      : "Not set";
  }, [masterCertifications, profile?.certification_ids]);
  const formattedSectors = useMemo(() => {
    const ids = preferences?.preferred_sector_ids ?? [];

    return ids.length
      ? ids
          .map(
            (id: number) =>
              masterSectors.find((item) => item.id === id)?.name ?? "",
          )
          .filter(Boolean)
          .join(", ")
      : "Not set";
  }, [masterSectors, preferences?.preferred_sector_ids]);
  const formattedExperience = useMemo(() => {
    if (!experience) return "Fresher";
    const area = masterFunctionalAreas.find(
      (item) => item.id === experience.functional_area_id,
    )?.name;

    return `${experience.exp_years} year${experience.exp_years > 1 ? "s" : ""}${area ? ` (${area})` : ""}`;
  }, [experience, masterFunctionalAreas]);
  const initials = useMemo(
    () =>
      !profile?.name
        ? "P"
        : profile.name
            .split(" ")
            .map((name: string) => name[0])
            .slice(0, 2)
            .join("")
            .toUpperCase(),
    [profile?.name],
  );
  const completeness = useMemo(() => {
    let score = 0;

    if (profile?.name) score += 15;
    if (profile?.state_id) score += 15;
    if (profile?.date_of_birth) score += 15;
    if (profile?.category_id) score += 15;
    if (profile?.phone_number) score += 15;
    if (qualifications.length) score += 15;
    if (preferences?.preferred_sector_ids?.length) score += 10;

    return score;
  }, [preferences, profile, qualifications]);
  const handleFinishProfile = () => {
    if (
      !profile?.name ||
      !profile?.state_id ||
      !profile?.date_of_birth ||
      !profile?.category_id
    )
      personalModal.onOpen();
    else if (!qualifications.length) educationModal.onOpen();
    else if (!preferences?.preferred_sector_ids?.length)
      preferencesModal.onOpen();
    else if (!profile?.phone_number) alertsModal.onOpen();
  };

  return (
    <div className="mx-auto max-w-lg md:max-w-2xl py-6 text-slate-900 dark:text-[#f2ecff] pb-24 md:pb-8">
      <div className="flex flex-col items-center text-center gap-4 mb-8">
        <button
          className="relative group cursor-pointer focus:outline-none bg-transparent border-0"
          type="button"
          onClick={personalModal.onOpen}
        >
          {profile?.avatar_url ? (
            // eslint-disable-next-line @next/next/no-img-element
            <img
              alt="Avatar"
              className="h-28 w-28 rounded-full border-[3px] border-[#9d31bd] dark:border-[#e293ff] object-cover shadow-lg transition-transform duration-300 group-hover:scale-105"
              src={profile.avatar_url}
            />
          ) : (
            <div className="h-28 w-28 rounded-full bg-gradient-to-tr from-[#9d31bd] to-[#dca0f2] border-[3px] border-white/10 text-white flex items-center justify-center text-4xl font-bold shadow-lg transition-transform duration-300 group-hover:scale-105">
              {initials}
            </div>
          )}
          <div className="absolute bottom-1 right-1 h-8 w-8 bg-[#c986e6] hover:bg-[#b573d2] dark:bg-[#dca0f2] dark:hover:bg-[#cd8de3] rounded-full border-2 border-white dark:border-[#0f0d18] text-white dark:text-[#0f0d18] flex items-center justify-center shadow-md transition-transform duration-200 group-hover:scale-110">
            <LuPencil className="h-3.5 w-3.5" />
          </div>
        </button>
        <div className="space-y-1">
          <h2 className="text-3xl font-extrabold tracking-tight text-slate-900 dark:text-white">
            {profile?.name || "New User"}
          </h2>
          <p className="text-xs font-black uppercase tracking-[0.25em] text-[#9d31bd] dark:text-[#e79cff]">
            {selectedStateName}
          </p>
        </div>
      </div>
      <ProfileCompletenessCard
        completeness={completeness}
        onFinishProfile={handleFinishProfile}
      />
      <ProfileStats
        examsTrackedCount={examsTrackedCount}
        matchedJobsCount={eligibleJobsCount}
        savedJobsCount={savedJobsCount}
      />
      <div className="space-y-8 mb-12">
        <ProfileSection title="Personal">
          <ProfileRowButton
            label="Full Name"
            value={profile?.name || "Not set"}
            onClick={personalModal.onOpen}
          />
          <ProfileRowButton
            label="Date of Birth"
            value={formattedDob}
            onClick={personalModal.onOpen}
          />
          <ProfileRowButton
            label="Category"
            value={selectedCategoryCode}
            onClick={personalModal.onOpen}
          />
          <ProfileRowButton
            label="State"
            value={selectedStateName}
            onClick={personalModal.onOpen}
          />
        </ProfileSection>
        <ProfileSection title="Education">
          <ProfileRowButton
            label="Qualifications"
            value={formattedQuals}
            onClick={educationModal.onOpen}
          />
          <ProfileRowButton
            label="Certifications"
            value={formattedCerts}
            onClick={educationModal.onOpen}
          />
        </ProfileSection>
        <ProfileSection title="Preferences">
          <ProfileRowButton
            label="Sectors"
            value={formattedSectors}
            onClick={preferencesModal.onOpen}
          />
          <ProfileRowButton
            label="Experience"
            value={formattedExperience}
            onClick={preferencesModal.onOpen}
          />
        </ProfileSection>
        <ProfileSection title="Alerts">
          <ProfileRowButton
            badge={
              profile?.phone_number ? (
                <span className="rounded-full bg-emerald-500/10 px-2 py-0.5 text-[10px] font-bold text-emerald-500 flex items-center gap-1">
                  <span className="h-1.5 w-1.5 rounded-full bg-emerald-500 animate-pulse" />
                  ACTIVE
                </span>
              ) : undefined
            }
            label="WhatsApp"
            value={
              profile?.phone_number ? `+91 ${profile.phone_number}` : "Not set"
            }
            onClick={alertsModal.onOpen}
          />
        </ProfileSection>
      </div>
      <PersonalDetailsModal
        isOpen={personalModal.isOpen}
        masterCategories={masterCategories}
        masterStates={masterStates}
        profile={profile}
        userId={userId}
        onClose={personalModal.onClose}
        onSuccess={setProfile}
      />
      <EducationModal
        isOpen={educationModal.isOpen}
        masterCertifications={masterCertifications}
        masterDegrees={masterDegrees}
        masterLevels={masterLevels}
        masterSpecializations={masterSpecializations}
        profile={profile}
        qualifications={qualifications}
        userId={userId}
        onClose={educationModal.onClose}
        onSuccess={(updatedQualifications, updatedProfile) => {
          setQualifications(updatedQualifications);
          setProfile(updatedProfile);
        }}
      />
      <PreferencesModal
        experience={experience}
        isOpen={preferencesModal.isOpen}
        masterFunctionalAreas={masterFunctionalAreas}
        masterSectors={masterSectors}
        preferences={preferences}
        userId={userId}
        onClose={preferencesModal.onClose}
        onSuccess={(updatedPreferences, updatedExperience) => {
          setPreferences(updatedPreferences);
          setExperience(updatedExperience);
        }}
      />
      <AlertsModal
        isOpen={alertsModal.isOpen}
        profile={profile}
        userId={userId}
        onClose={alertsModal.onClose}
        onSuccess={setProfile}
      />
    </div>
  );
}
