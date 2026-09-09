"use client";

import type { FeedbackActionState } from "@/types/actions";

import { useActionState } from "react";
import { useFormStatus } from "react-dom";
import { Button } from "@heroui/button";
import { Input, Textarea } from "@heroui/input";

import { submitFeedback } from "@/app/(public)/feedback/actions";

const initialState: FeedbackActionState = {};

function SubmitButton() {
  const { pending } = useFormStatus();

  return (
    <Button
      className="w-full text-white font-medium bg-primary"
      isLoading={pending}
      type="submit"
      variant="shadow"
    >
      Send feedback
    </Button>
  );
}

export default function FeedbackForm() {
  const [state, formAction] = useActionState(submitFeedback, initialState);

  return (
    <form action={formAction} className="space-y-5">
      {/* Honeypot */}
      <input
        aria-hidden="true"
        autoComplete="off"
        className="hidden"
        name="company"
        tabIndex={-1}
        type="text"
      />

      <Input
        defaultValue={state.formValues?.name ?? ""}
        label="Your name (optional)"
        name="name"
        placeholder="What should we call you?"
      />

      <Input
        defaultValue={state.formValues?.email ?? ""}
        label="Email (optional)"
        name="email"
        placeholder="Only if you want a reply"
        type="email"
      />

      <Textarea
        isRequired
        defaultValue={state.formValues?.message ?? ""}
        label="What should we improve?"
        maxRows={8}
        minRows={6}
        name="message"
        placeholder="Tell us what worked, what didn’t, and what you want next."
      />

      {/* Messages */}
      {state.error && <p className="text-sm text-danger">{state.error}</p>}
      {state.success && <p className="text-sm text-success">{state.success}</p>}

      {/* Full width button */}
      <SubmitButton />
    </form>
  );
}
