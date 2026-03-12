"use client";

import { useActionState } from "react";

import { CreateJobState, JobDetailsSectionProps } from "@/types/addjob";
import { createJobPosting } from "@/app/admin/jobs/new/actions";

import JobDetailsSection from "./JobDetailsSection";
import JobClassificationSection from "./JobClassificationSection";
import AdvertisementUrlsSection from "./AdvertisementUrlsSection";
import JobNotificationSection from "./JobNotificationSection";
import FormFooter from "./FormFooter";
import ErrorBanner from "./ErrorBanner";
import ApplyUrlSection from "./ApplyUrlSection";

const initialState: CreateJobState = {
  success: false,
  message: "",
  fieldErrors: {},
  values: {},
};

export default function CreateJobForm({
  departmentOptions,
}: JobDetailsSectionProps) {
  const [state, formAction, isPending] = useActionState<
    CreateJobState,
    FormData
  >(createJobPosting, initialState);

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
        values={state.values}
      />
      <AdvertisementUrlsSection fieldErrors={state.fieldErrors} />
      <ApplyUrlSection fieldErrors={state.fieldErrors} />
      <JobNotificationSection />
      <FormFooter isPending={isPending} />
    </form>
  );
}
