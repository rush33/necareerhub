import { LabelValueOptions } from "@/types/inputfields";

export const STATES = [
  { id: 1, name: "Assam", slug: "assam" },
  { id: 2, name: "Arunachal Pradesh", slug: "arunachal-pradesh" },
  { id: 3, name: "Manipur", slug: "manipur" },
  { id: 4, name: "Meghalaya", slug: "meghalaya" },
  { id: 5, name: "Mizoram", slug: "mizoram" },
  { id: 6, name: "Nagaland", slug: "nagaland" },
  { id: 7, name: "Tripura", slug: "tripura" },
  { id: 8, name: "Sikkim", slug: "sikkim" },
];

export const STATE_OPTIONS: LabelValueOptions = [
  { label: "All India", value: "all" },
  ...STATES.map((s) => ({
    label: s.name,
    value: s.slug,
  })),
];

export const EXCLUSIVE_STATE_OPTIONS: LabelValueOptions = [
  ...STATES.map((s) => ({
    label: s.name,
    value: s.slug,
  })),
];

export const STATES_SLUGS = STATES.map((s) => ({
  name: s.name,
  slug: s.slug,
}));
