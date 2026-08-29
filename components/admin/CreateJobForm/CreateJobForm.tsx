"use client";

import { useActionState } from "react";

import { CreateJobState } from "@/types/addjob";
import { createJobPosting } from "@/app/admin/jobs/new/manual/actions";
import { updateJobPosting } from "@/app/admin/jobs/actions";

import JobDetailsSection from "./JobDetailsSection";
import JobClassificationSection from "./JobClassificationSection";
import EligibilityCriteriaSection from "./EligibilityCriteriaSection";
import AdvertisementUrlsSection from "./AdvertisementUrlsSection";
import JobNotificationSection from "./JobNotificationSection";
import FormFooter from "./FormFooter";
import ErrorBanner from "./ErrorBanner";
import ApplyUrlSection from "./ApplyUrlSection";

interface CreateJobFormProps {
  departmentOptions: { key: string; label: string }[];
  sectors: { id: number; name: string }[];
  qualificationLevels: { id: number; name: string }[];
  degrees: { id: number; name: string; qualification_level_id: number }[];
  specializations: { id: number; name: string; degree_id: number | null }[];
  functionalAreas: { id: number; name: string }[];
  certifications: { id: number; name: string }[];
  jobId?: string;
  initialValues?: any;
}

export default function CreateJobForm({
  departmentOptions,
  sectors,
  qualificationLevels,
  degrees,
  specializations,
  functionalAreas,
  certifications,
  jobId,
  initialValues,
}: CreateJobFormProps) {
  const isEdit = !!jobId;
  const boundAction = isEdit ? updateJobPosting.bind(null, jobId) : createJobPosting;

  const [state, formAction, isPending] = useActionState<
    CreateJobState,
    FormData
  >(boundAction, {
    success: false,
    message: "",
    fieldErrors: {},
    values: initialValues || {},
  });

  return (
    <form action={formAction}>
      {/* Global error/success banner */}
      {state.message && <ErrorBanner state={state} />}

      <JobDetailsSection
        departmentOptions={departmentOptions}
        fieldErrors={state.fieldErrors}
        values={state.values}
      />

      <JobClassificationSection
        fieldErrors={state.fieldErrors}
        sectors={sectors}
        values={state.values}
      />

      <EligibilityCriteriaSection
        certifications={certifications}
        degrees={degrees}
        functionalAreas={functionalAreas}
        qualificationLevels={qualificationLevels}
        specializations={specializations}
        values={state.values}
      />

      <AdvertisementUrlsSection
        fieldErrors={state.fieldErrors}
        values={state.values}
      />
      <ApplyUrlSection fieldErrors={state.fieldErrors} values={state.values} />
      <JobNotificationSection values={state.values} />
      <FormFooter isPending={isPending} mode={isEdit ? "edit" : "create"} />
    </form>
  );
}
