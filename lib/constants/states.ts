import { LabelValueOptions } from "@/types/inputfields";

export const STATE_OPTIONS: LabelValueOptions = [
  { label: "All India", value: "all" },
  { label: "Assam", value: "assam" },
  { label: "Arunachal Pradesh", value: "arunachal-pradesh" },
  { label: "Manipur", value: "manipur" },
  { label: "Meghalaya", value: "meghalaya" },
  { label: "Mizoram", value: "mizoram" },
  { label: "Nagaland", value: "nagaland" },
  { label: "Tripura", value: "tripura" },
  { label: "Sikkim", value: "sikkim" },
];

export const STATES_SLUGS = [
  { name: "Assam", slug: "assam" },
  { name: "Meghalaya", slug: "meghalaya" },
  { name: "Nagaland", slug: "nagaland" },
  { name: "Manipur", slug: "manipur" },
  { name: "Mizoram", slug: "mizoram" },
  { name: "Tripura", slug: "tripura" },
  { name: "Arunachal Pradesh", slug: "arunachal-pradesh" },
  { name: "Sikkim", slug: "sikkim" },
];

export function getStateName(slug: string) {
  return STATES_SLUGS.find((s) => s.slug === slug)?.name;
}
