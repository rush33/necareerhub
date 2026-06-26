import { LabelValueOptions } from "@/types/inputfields";

export const BLOG_TYPES = [
  { id: 1, name: "Scholarships", slug: "scholarship" },
  { id: 2, name: "Admissions", slug: "admission" },
  { id: 3, name: "Guides", slug: "guide" },
  { id: 4, name: "Admit Cards", slug: "admit" },
];

export const BLOG_TYPE_OPTIONS: LabelValueOptions = [
  { label: "All Posts", value: "all" },
  ...BLOG_TYPES.map((t) => ({
    label: t.name,
    value: t.slug,
  })),
];
