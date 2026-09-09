export type StateObj = { id: number; name: string };
export type CategoryObj = { id: number; name: string };
export type LevelObj = { id: number; name: string };
export type DegreeObj = {
  id: number;
  name: string;
  qualification_level_id: number;
};
export type SpecializationObj = {
  id: number;
  name: string;
  degree_id: number | null;
};
export type CertificationObj = { id: number; name: string };
export type SectorObj = { id: number; name: string };
export type FunctionalAreaObj = { id: number; name: string };

export type UserQualInput = {
  id: string;
  levelId: string;
  degreeId: string;
  specializationId: string;
};

export interface AlertsModalProps {
  isOpen: boolean;
  onClose: () => void;
  userId: string;
  profile: any;
  onSuccess: (updatedProfile: any) => void;
}

export interface EducationModalProps {
  isOpen: boolean;
  onClose: () => void;
  userId: string;
  profile: any;
  qualifications: UserQualInput[];
  masterLevels: LevelObj[];
  masterDegrees: DegreeObj[];
  masterSpecializations: SpecializationObj[];
  masterCertifications: CertificationObj[];
  onSuccess: (updatedQuals: UserQualInput[], updatedProfile: any) => void;
}

export interface PersonalDetailsModalProps {
  isOpen: boolean;
  onClose: () => void;
  userId: string;
  profile: any;
  masterCategories: CategoryObj[];
  masterStates: StateObj[];
  onSuccess: (updatedProfile: any) => void;
}

export interface PreferencesModalProps {
  isOpen: boolean;
  onClose: () => void;
  userId: string;
  preferences: any;
  experience: any;
  masterSectors: SectorObj[];
  masterFunctionalAreas: FunctionalAreaObj[];
  onSuccess: (updatedPrefs: any, updatedExp: any) => void;
}

export interface ProfileCompletenessCardProps {
  completeness: number;
  onFinishProfile: () => void;
}

export interface ProfileSectionProps {
  title: string;
  children: React.ReactNode;
}

export interface ProfileRowButtonProps {
  label: string;
  value: string;
  onClick: () => void;
  badge?: React.ReactNode;
}

export interface ProfileStatsProps {
  matchedJobsCount: number;
  savedJobsCount: number;
  examsTrackedCount: number;
}
