"use client";

import { useEffect, useState, useMemo } from "react";
import { useRouter } from "next/navigation";
import { Skeleton } from "@heroui/skeleton";
import { useDisclosure } from "@heroui/modal";
import { LuPencil } from "react-icons/lu";

import { createClient } from "@/lib/supabase/client";
import { useAuth } from "@/components/auth/AuthProvider";
import {
  StateObj,
  CategoryObj,
  LevelObj,
  DegreeObj,
  SpecializationObj,
  CertificationObj,
  SectorObj,
  FunctionalAreaObj,
  UserQualInput,
} from "@/components/profile/types";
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

export default function ProfilePage() {
  const router = useRouter();
  const { logout } = useAuth();
  const supabase = useMemo(() => createClient(), []);

  // Fetching States
  const [isFetching, setIsFetching] = useState(true);

  // User Profile Data States
  const [userId, setUserId] = useState("");
  const [profile, setProfile] = useState<any>(null);
  const [qualifications, setQualifications] = useState<UserQualInput[]>([]);
  const [experience, setExperience] = useState<any>(null);
  const [preferences, setPreferences] = useState<any>(null);

  // Statistics
  const [matchedJobsCount, setMatchedJobsCount] = useState(0);
  const [savedJobsCount, setSavedJobsCount] = useState(0);
  const [examsTrackedCount, setExamsTrackedCount] = useState(0);

  // Master Lists
  const [masterStates, setMasterStates] = useState<StateObj[]>([]);
  const [masterCategories, setMasterCategories] = useState<CategoryObj[]>([]);
  const [masterLevels, setMasterLevels] = useState<LevelObj[]>([]);
  const [masterDegrees, setMasterDegrees] = useState<DegreeObj[]>([]);
  const [masterSpecializations, setMasterSpecializations] = useState<
    SpecializationObj[]
  >([]);
  const [masterCertifications, setMasterCertifications] = useState<
    CertificationObj[]
  >([]);
  const [masterSectors, setMasterSectors] = useState<SectorObj[]>([]);
  const [masterFunctionalAreas, setMasterFunctionalAreas] = useState<
    FunctionalAreaObj[]
  >([]);

  // Edit Modals Control
  const personalModal = useDisclosure();
  const educationModal = useDisclosure();
  const preferencesModal = useDisclosure();
  const alertsModal = useDisclosure();

  // Load profile & master data on mount
  useEffect(() => {
    async function loadData() {
      try {
        const {
          data: { session },
        } = await supabase.auth.getSession();

        if (!session?.user) return;

        const user = session.user;

        setUserId(user.id);

        // Fetch User and Master data in parallel
        const [
          profileRes,
          qualsRes,
          expRes,
          prefRes,
          savedCountRes,
          examsCountRes,
          matchedRes,
          statesRes,
          categoriesRes,
          levelsRes,
          degreesRes,
          specsRes,
          certsRes,
          sectorsRes,
          funcAreasRes,
        ] = await Promise.all([
          supabase.from("profiles").select("*").eq("id", user.id).maybeSingle(),
          supabase
            .from("user_qualifications")
            .select("*")
            .eq("user_id", user.id),
          supabase
            .from("user_experiences")
            .select("*")
            .eq("user_id", user.id)
            .maybeSingle(),
          supabase
            .from("user_preferences")
            .select("*")
            .eq("user_id", user.id)
            .maybeSingle(),
          supabase
            .from("saved_jobs")
            .select("job_id", { count: "exact", head: true })
            .eq("user_id", user.id),
          supabase
            .from("notifications")
            .select("id", { count: "exact", head: true })
            .eq("user_id", user.id),
          supabase.rpc("get_eligible_jobs_mvp", { p_user_id: user.id }),
          supabase.from("states").select("id, name").order("name"),
          supabase
            .from("master_category_reservations")
            .select("id, name")
            .order("id"),
          supabase
            .from("master_qualification_levels")
            .select("id, name")
            .order("id"),
          supabase
            .from("master_degrees")
            .select("id, name, qualification_level_id")
            .order("name"),
          supabase
            .from("master_specializations")
            .select("id, name, degree_id")
            .order("name"),
          supabase
            .from("master_certifications")
            .select("id, name")
            .order("name"),
          supabase.from("master_sectors").select("id, name").order("name"),
          supabase
            .from("master_functional_areas")
            .select("id, name")
            .order("name"),
        ]);

        if (profileRes.data) setProfile(profileRes.data);
        if (qualsRes.data) {
          setQualifications(
            qualsRes.data.map((q: any) => ({
              id: crypto.randomUUID(),
              levelId: String(q.qualification_level_id),
              degreeId: String(q.degree_id),
              specializationId: q.specialization_id
                ? String(q.specialization_id)
                : "",
            })),
          );
        }
        if (expRes.data) setExperience(expRes.data);
        if (prefRes.data) setPreferences(prefRes.data);

        setSavedJobsCount(savedCountRes.count ?? 0);
        setExamsTrackedCount(examsCountRes.count ?? 0);
        setMatchedJobsCount(matchedRes.data ? matchedRes.data.length : 0);

        // Master lists
        if (statesRes.data) setMasterStates(statesRes.data);
        if (categoriesRes.data) setMasterCategories(categoriesRes.data);
        if (levelsRes.data) setMasterLevels(levelsRes.data);
        if (degreesRes.data) setMasterDegrees(degreesRes.data);
        if (specsRes.data) setMasterSpecializations(specsRes.data);
        if (certsRes.data) setMasterCertifications(certsRes.data);
        if (sectorsRes.data) setMasterSectors(sectorsRes.data);
        if (funcAreasRes.data) setMasterFunctionalAreas(funcAreasRes.data);
      } catch (err) {
        console.error("Error loading profile data: ", err);
      } finally {
        setIsFetching(false);
      }
    }

    loadData();
  }, [router, supabase]);

  // Formatter & Mappers
  const selectedStateName = useMemo(() => {
    if (!profile?.domicile_state_id) return "Not set";

    return (
      masterStates.find((s) => s.id === profile.domicile_state_id)?.name ??
      "Not set"
    );
  }, [profile?.domicile_state_id, masterStates]);

  const selectedCategoryCode = useMemo(() => {
    if (!profile?.category_id) return "Not set";

    return (
      masterCategories.find((c) => c.id === profile.category_id)?.name ??
      "Not set"
    );
  }, [profile?.category_id, masterCategories]);

  const formattedDob = useMemo(() => {
    if (!profile?.date_of_birth) return "Not set";
    const date = new Date(profile.date_of_birth);

    if (isNaN(date.getTime())) return "Not set";

    return date.toLocaleDateString("en-IN", {
      day: "numeric",
      month: "long",
      year: "numeric",
    });
  }, [profile?.date_of_birth]);

  const formattedQuals = useMemo(() => {
    if (qualifications.length === 0) return "Not set";

    return qualifications
      .map((q) => {
        const degreeName =
          masterDegrees.find((d) => String(d.id) === q.degreeId)?.name ?? "";
        const specName = q.specializationId
          ? masterSpecializations.find(
              (s) => String(s.id) === q.specializationId,
            )?.name
          : "";

        return `${degreeName}${specName ? ` (${specName})` : ""}`;
      })
      .filter(Boolean)
      .join(", ");
  }, [qualifications, masterDegrees, masterSpecializations]);

  const formattedCerts = useMemo(() => {
    const certIds = profile?.certification_ids ?? [];

    if (certIds.length === 0) return "Not set";

    return certIds
      .map(
        (id: number) =>
          masterCertifications.find((c) => c.id === id)?.name ?? "",
      )
      .filter(Boolean)
      .join(", ");
  }, [profile?.certification_ids, masterCertifications]);

  const formattedSectors = useMemo(() => {
    const sectorIds = preferences?.preferred_sector_ids ?? [];

    if (sectorIds.length === 0) return "Not set";

    return sectorIds
      .map((id: number) => masterSectors.find((s) => s.id === id)?.name ?? "")
      .filter(Boolean)
      .join(", ");
  }, [preferences?.preferred_sector_ids, masterSectors]);

  const formattedExperience = useMemo(() => {
    if (!experience) return "Fresher";
    const areaName = masterFunctionalAreas.find(
      (a) => a.id === experience.functional_area_id,
    )?.name;

    return `${experience.exp_years} year${experience.exp_years > 1 ? "s" : ""}${
      areaName ? ` (${areaName})` : ""
    }`;
  }, [experience, masterFunctionalAreas]);

  const initials = useMemo(() => {
    if (!profile?.name) return "P";

    return profile.name
      .split(" ")
      .map((n: string) => n.charAt(0))
      .slice(0, 2)
      .join("")
      .toUpperCase();
  }, [profile?.name]);

  // Profile Completeness Score
  const completeness = useMemo(() => {
    let score = 0;

    if (profile?.name) score += 15;
    if (profile?.domicile_state_id) score += 15;
    if (profile?.date_of_birth) score += 15;
    if (profile?.category_id) score += 15;
    if (profile?.phone_number) score += 15;
    if (qualifications.length > 0) score += 15;
    if (preferences?.preferred_sector_ids?.length > 0) score += 10;

    return score;
  }, [profile, qualifications, preferences]);

  // Finishing profile navigation
  const handleFinishProfile = () => {
    if (
      !profile?.name ||
      !profile?.domicile_state_id ||
      !profile?.date_of_birth ||
      !profile?.category_id
    ) {
      personalModal.onOpen();
    } else if (qualifications.length === 0) {
      educationModal.onOpen();
    } else if (
      !preferences?.preferred_sector_ids ||
      preferences.preferred_sector_ids.length === 0
    ) {
      preferencesModal.onOpen();
    } else if (!profile?.phone_number) {
      alertsModal.onOpen();
    }
  };

  const handleLogout = async () => {
    await logout();
    router.push("/");
  };

  if (isFetching) {
    return (
      <div className="mx-auto max-w-lg md:max-w-2xl px-4 py-8 text-slate-900 dark:text-[#f2ecff]">
        <div className="flex flex-col items-center gap-6 mt-6">
          <Skeleton className="h-28 w-28 rounded-full bg-slate-200 dark:bg-white/10" />
          <Skeleton className="h-8 w-44 rounded-lg bg-slate-200 dark:bg-white/10" />
          <Skeleton className="h-4 w-28 rounded bg-slate-200 dark:bg-white/10" />
        </div>
        <div className="mt-10 space-y-6">
          <Skeleton className="h-24 w-full rounded-2xl bg-slate-200 dark:bg-white/10" />
          <Skeleton className="h-16 w-full rounded-2xl bg-slate-200 dark:bg-white/10" />
          <Skeleton className="h-48 w-full rounded-2xl bg-slate-200 dark:bg-white/10" />
        </div>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-lg md:max-w-2xl py-6 text-slate-900 dark:text-[#f2ecff] pb-24 md:pb-8">
      {/* Hero Header with Avatar and User Name */}
      <div className="flex flex-col items-center text-center gap-4 mb-8">
        <button
          className="relative group cursor-pointer focus:outline-none bg-transparent border-0"
          type="button"
          onClick={personalModal.onOpen}
        >
          {profile?.avatar_url ? (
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
          {/* Edit Overlay Circle */}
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

      {/* Completeness metrics */}
      <ProfileCompletenessCard
        completeness={completeness}
        onFinishProfile={handleFinishProfile}
      />

      {/* Counters statistics Row */}
      <ProfileStats
        examsTrackedCount={examsTrackedCount}
        matchedJobsCount={matchedJobsCount}
        savedJobsCount={savedJobsCount}
      />

      {/* Detailed Profile Sections */}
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

      {/* Modals injection */}
      <PersonalDetailsModal
        isOpen={personalModal.isOpen}
        masterCategories={masterCategories}
        masterStates={masterStates}
        profile={profile}
        userId={userId}
        onClose={personalModal.onClose}
        onSuccess={(updatedProfile) => setProfile(updatedProfile)}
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
        onSuccess={(updatedQuals, updatedProfile) => {
          setQualifications(updatedQuals);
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
        onSuccess={(updatedPrefs, updatedExp) => {
          setPreferences(updatedPrefs);
          setExperience(updatedExp);
        }}
      />

      <AlertsModal
        isOpen={alertsModal.isOpen}
        profile={profile}
        userId={userId}
        onClose={alertsModal.onClose}
        onSuccess={(updatedProfile) => setProfile(updatedProfile)}
      />
    </div>
  );
}
