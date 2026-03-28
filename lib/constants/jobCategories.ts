import { LabelValueOptions } from "@/types/inputfields";

export const JOB_CATEGORIES: LabelValueOptions = [
  { label: "Banking & Insurance", value: "banking" },
  { label: "Railway", value: "railway" },
  { label: "Public Sector (PSU)", value: "psu" },
  { label: "Engineering & Technical", value: "engineering" },
  { label: "Police & Law Enforcement", value: "police" },
  { label: "Defence & Paramilitary", value: "defence" },
  { label: "Clerical & Support Staff", value: "clerical" },
  { label: "Administrative", value: "administrative" },
  { label: "UPSC/SSC", value: "upsc_ssc" },

  { label: "Teaching & Education", value: "teaching" },
  { label: "Judiciary & Legal", value: "judiciary" },
  { label: "Non Technical", value: "non_technical" },

  { label: "Research & Scientific", value: "research" },
  { label: "Postal & Communication", value: "postal" },

  { label: "Healthcare & Medical", value: "healthcare" },
  { label: "Sports", value: "sports" },
];

export const ALLOWED_CATEGORY_VALUES = JOB_CATEGORIES.map((c) => c.value);

export const MAX_CATEGORIES_FOR_ALERTS = 5;
