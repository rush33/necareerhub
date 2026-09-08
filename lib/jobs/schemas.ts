import { z } from "zod";

import { normalizeUrl } from "@/utils/helpers";

export const AdvertisementSchema = z.object({
  label: z.string().min(1).max(100),
  url: z.preprocess(normalizeUrl, z.url("Invalid advertisement URL")),
});

export const AdvertisementsUrlSchema = z.array(AdvertisementSchema).min(1);

export const JobPostingSchema = z.object({
  title: z.string().trim().min(5).max(100),
  department_id: z.uuid(),
  category: z.string().min(1),
  salary_min: z.number().min(0).optional().nullable(),
  salary_max: z.number().min(0).optional().nullable(),
  overview: z.string().min(10),
  description: z.string().min(10),
  application_fee: z.number().min(0),
  source_website: z.preprocess(normalizeUrl, z.url()),
  last_date: z
    .string()
    .refine((d) => !Number.isNaN(Date.parse(d)), "Invalid date"),
  keywords: z.array(z.string().min(1)).min(1),
  advertisement_url: AdvertisementsUrlSchema,
  apply_url: AdvertisementsUrlSchema,
  age_min: z.preprocess(
    (val) =>
      val === "" || val === null || val === undefined ? undefined : Number(val),
    z.number().min(0).optional().nullable(),
  ),
  age_max_gen: z.preprocess(
    (val) =>
      val === "" || val === null || val === undefined ? undefined : Number(val),
    z.number().min(0).optional().nullable(),
  ),
  sector_id: z.preprocess(
    (val) =>
      val === "" || val === null || val === undefined ? undefined : Number(val),
    z.number().min(1).optional().nullable(),
  ),
  state_id: z.preprocess(
    (val) =>
      val === "" || val === null || val === undefined ? undefined : Number(val),
    z.number().min(1).optional().nullable(),
  ),
});

export const EligibilityRequirementSchema = z.object({
  qualification_level_id: z.coerce
    .number()
    .min(1, "Qualification level is required"),
  degree_id: z.coerce.number().optional().nullable(),
  specialization_id: z.coerce.number().optional().nullable(),
  functional_area_id: z.coerce.number().optional().nullable(),
  exp_years_required: z.coerce.number().min(0).optional().default(0),
  required_certification_ids: z.array(z.coerce.number()).optional().default([]),
});

export const EligibilityGroupSchema = z.object({
  id: z.string().optional(),
  role_name: z.string().trim().optional().nullable(),
  requirements: z
    .array(EligibilityRequirementSchema)
    .min(1, "Each group must have at least one qualification requirement"),
});

export const EligibilityCriteriaSchema = z.array(EligibilityGroupSchema);
