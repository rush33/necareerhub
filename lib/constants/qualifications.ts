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
