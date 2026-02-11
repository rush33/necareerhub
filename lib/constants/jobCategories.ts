import { LabelValueOptions } from "@/types/inputfields";

export const JOB_CATEGORIES: LabelValueOptions = [
  { label: "UPSC/SSC", value: "upsc_ssc" },
  // { label: "Central Govt", value: "central" },
  // { label: "State Govt", value: "state" },

  { label: "Banking & Insurance", value: "banking" },
  { label: "Railway", value: "railway" },
  { label: "Defence & Paramilitary", value: "defence" },
  { label: "Public Sector (PSU)", value: "psu" },

  { label: "Teaching & Education", value: "teaching" },
  { label: "Judiciary & Legal", value: "judiciary" },

  { label: "Police & Law Enforcement", value: "police" },
  { label: "Healthcare & Medical", value: "healthcare" },

  { label: "Engineering & Technical", value: "engineering" },
  { label: "Administrative", value: "administrative" },

  { label: "Research & Scientific", value: "research" },
  { label: "Postal & Communication", value: "postal" },

  { label: "Clerical & Support Staff", value: "clerical" },
  { label: "Non Technical", value: "non_technical" },
];

export const ALLOWED_CATEGORY_VALUES = JOB_CATEGORIES.map((c) => c.value);

export const MAX_CATEGORIES_FOR_ALERTS = 5;
