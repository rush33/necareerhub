import { QualificationOption } from "@/types/inputfields";

export const QUALIFICATIONS: QualificationOption[] = [
  { label: "Any", value: "all", rank: 0 },
  { label: "8th Pass", value: "8th_pass", rank: 10 },
  { label: "10th Pass", value: "10th_pass", rank: 20 },
  { label: "12th Pass", value: "12th_pass", rank: 30 },
  { label: "ITI", value: "iti", rank: 32 },
  { label: "Diploma", value: "diploma", rank: 35 },
  { label: "Graduate", value: "graduate", rank: 40 },
  { label: "Post Graduate", value: "post_graduate", rank: 50 },
  { label: "Engineering", value: "engineering", rank: 45 },
  { label: "Medical", value: "medical", rank: 55 },
];

export type OnboardingQualificationOption = {
  id: number;
  name: string;
  title: string;
  subtitle: string;
};

export const ONBOARDING_QUALIFICATIONS: OnboardingQualificationOption[] = [
  { id: 1, name: "Schooling", title: "10th", subtitle: "MATRICULATION" },
  { id: 1, name: "Schooling", title: "12th", subtitle: "INTERMEDIATE" },
  { id: 2, name: "ITI / Vocational", title: "ITI", subtitle: "VOCATIONAL" },
  { id: 3, name: "Diploma", title: "Diploma", subtitle: "POLYTECHNIC" },
  { id: 4, name: "Graduation (UG)", title: "Graduate", subtitle: "BACHELORS" },
  { id: 5, name: "Post Graduation (PG)", title: "PG", subtitle: "MASTERS" },
  {
    id: 6,
    name: "Professional Bodies",
    title: "Professional",
    subtitle: "CA/CMA etc",
  },
  { id: 7, name: "Doctorate", title: "PhD", subtitle: "DOCTORATE" },
];
