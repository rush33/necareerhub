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
  sub_category: z.string().min(1),
  state: z.string().min(1),
  min_qualification: z.string().min(1),
  min_qualification_rank: z.number().min(0),
  salary_min: z.number().min(0).optional(),
  salary_max: z.number().min(0).optional(),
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
});
