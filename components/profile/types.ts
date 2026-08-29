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
