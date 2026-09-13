import { useEffect, useMemo, useState } from "react";

import { createClient } from "@/lib/supabase/client";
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

type UseProfileDataParams = {
  isAuthenticated: boolean | null;
  userId?: string;
};

export function useProfileData({
  isAuthenticated,
  userId: authenticatedUserId,
}: UseProfileDataParams) {
  const supabase = useMemo(() => createClient(), []);
  const [isFetching, setIsFetching] = useState(true);
  const [userId, setUserId] = useState("");
  const [profile, setProfile] = useState<any>(null);
  const [qualifications, setQualifications] = useState<UserQualInput[]>([]);
  const [experience, setExperience] = useState<any>(null);
  const [preferences, setPreferences] = useState<any>(null);
  const [savedJobsCount, setSavedJobsCount] = useState(0);
  const [examsTrackedCount, setExamsTrackedCount] = useState(0);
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

  useEffect(() => {
    let cancelled = false;

    const clearData = () => {
      setUserId("");
      setProfile(null);
      setQualifications([]);
      setExperience(null);
      setPreferences(null);
      setSavedJobsCount(0);
      setExamsTrackedCount(0);
      setMasterStates([]);
      setMasterCategories([]);
      setMasterLevels([]);
      setMasterDegrees([]);
      setMasterSpecializations([]);
      setMasterCertifications([]);
      setMasterSectors([]);
      setMasterFunctionalAreas([]);
    };

    async function loadData() {
      if (isAuthenticated === null) return;

      if (!isAuthenticated || !authenticatedUserId) {
        clearData();
        setIsFetching(false);
        return;
      }

      setIsFetching(true);
      setUserId(authenticatedUserId);

      try {
        const [
          profileRes,
          qualsRes,
          expRes,
          prefRes,
          savedCountRes,
          examsCountRes,
          statesRes,
          categoriesRes,
          levelsRes,
          degreesRes,
          specsRes,
          certsRes,
          sectorsRes,
          funcAreasRes,
        ] = await Promise.all([
          supabase
            .from("profiles")
            .select("*")
            .eq("id", authenticatedUserId)
            .maybeSingle(),
          supabase
            .from("user_qualifications")
            .select("*")
            .eq("user_id", authenticatedUserId),
          supabase
            .from("user_experiences")
            .select("*")
            .eq("user_id", authenticatedUserId)
            .maybeSingle(),
          supabase
            .from("user_preferences")
            .select("*")
            .eq("user_id", authenticatedUserId)
            .maybeSingle(),
          supabase
            .from("saved_jobs")
            .select("job_id", { count: "exact", head: true })
            .eq("user_id", authenticatedUserId),
          supabase
            .from("notifications")
            .select("id", { count: "exact", head: true })
            .eq("user_id", authenticatedUserId),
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

        if (cancelled) return;

        const firstError = [
          profileRes,
          qualsRes,
          expRes,
          prefRes,
          savedCountRes,
          examsCountRes,
          statesRes,
          categoriesRes,
          levelsRes,
          degreesRes,
          specsRes,
          certsRes,
          sectorsRes,
          funcAreasRes,
        ].find((result) => result.error)?.error;

        if (firstError) throw firstError;

        setProfile(profileRes.data);
        setQualifications(
          (qualsRes.data ?? []).map((q: any) => ({
            id: crypto.randomUUID(),
            levelId: String(q.qualification_level_id),
            degreeId: String(q.degree_id),
            specializationId: q.specialization_id
              ? String(q.specialization_id)
              : "",
          })),
        );
        setExperience(expRes.data);
        setPreferences(prefRes.data);
        setSavedJobsCount(savedCountRes.count ?? 0);
        setExamsTrackedCount(examsCountRes.count ?? 0);
        setMasterStates(statesRes.data ?? []);
        setMasterCategories(categoriesRes.data ?? []);
        setMasterLevels(levelsRes.data ?? []);
        setMasterDegrees(degreesRes.data ?? []);
        setMasterSpecializations(specsRes.data ?? []);
        setMasterCertifications(certsRes.data ?? []);
        setMasterSectors(sectorsRes.data ?? []);
        setMasterFunctionalAreas(funcAreasRes.data ?? []);
      } catch (error) {
        if (!cancelled) console.error("Error loading profile data:", error);
      } finally {
        if (!cancelled) setIsFetching(false);
      }
    }

    loadData();

    return () => {
      cancelled = true;
    };
  }, [authenticatedUserId, isAuthenticated, supabase]);

  return {
    isFetching,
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
  };
}
