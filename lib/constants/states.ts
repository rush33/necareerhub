import { LabelValueOptions } from "@/types/inputfields";
import { StateKey } from "@/types/job";
import { Location } from "@/types/job";

export const STATES = [
  { id: 1, name: "Assam", slug: "assam" },
  { id: 2, name: "Arunachal Pradesh", slug: "arunachal-pradesh" },
  { id: 3, name: "Meghalaya", slug: "meghalaya" },
  { id: 4, name: "Nagaland", slug: "nagaland" },
  { id: 5, name: "Manipur", slug: "manipur" },
  { id: 6, name: "Mizoram", slug: "mizoram" },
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

export const stateCityMap: Record<StateKey, Location[]> = {
  assam: [
    { city: "Guwahati", state: "Assam", postalCode: "781001" },
    { city: "Dibrugarh", state: "Assam", postalCode: "786001" },
    { city: "Silchar", state: "Assam", postalCode: "788001" },
    { city: "Jorhat", state: "Assam", postalCode: "785004 " },
    { city: "Sivasagar", state: "Assam", postalCode: "785640 " },
  ],

  "arunachal-pradesh": [
    { city: "Itanagar", state: "Arunachal Pradesh", postalCode: "791111" },
    { city: "Naharlagun", state: "Arunachal Pradesh", postalCode: "791110" },
    { city: "Tawang", state: "Arunachal Pradesh", postalCode: "790104" },
  ],

  meghalaya: [
    { city: "Shillong", state: "Meghalaya", postalCode: "793001" },
    { city: "Tura", state: "Meghalaya", postalCode: "794001" },
    { city: "Jowai", state: "Meghalaya", postalCode: "793150" },
  ],

  manipur: [
    { city: "Imphal", state: "Manipur", postalCode: "795001" },
    { city: "Thoubal", state: "Manipur", postalCode: "795138" },
    { city: "Churachandpur", state: "Manipur", postalCode: "795128" },
  ],

  mizoram: [
    { city: "Aizawl", state: "Mizoram", postalCode: "796001" },
    { city: "Lunglei", state: "Mizoram", postalCode: "796701" },
    { city: "Champhai", state: "Mizoram", postalCode: "796321" },
  ],

  nagaland: [
    { city: "Kohima", state: "Nagaland", postalCode: "797001" },
    { city: "Dimapur", state: "Nagaland", postalCode: "797112" },
    { city: "Mokokchung", state: "Nagaland", postalCode: "798601" },
  ],

  tripura: [
    { city: "Agartala", state: "Tripura", postalCode: "799001" },
    { city: "Udaipur", state: "Tripura", postalCode: "799120" },
    { city: "Dharmanagar", state: "Tripura", postalCode: "799250" },
  ],

  sikkim: [
    { city: "Gangtok", state: "Sikkim", postalCode: "737101" },
    { city: "Namchi", state: "Sikkim", postalCode: "737126" },
    { city: "Gyalshing", state: "Sikkim", postalCode: "737111" },
  ],
};
