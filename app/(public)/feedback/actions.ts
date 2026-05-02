"use server";

import { headers } from "next/headers";

import { createServerSupabaseClient } from "@/lib/supabase/server";

export type FeedbackActionState = {
  error?: string;
  success?: string;
  formValues?: {
    name?: string;
    email?: string;
    message?: string;
  };
};

function cleanValue(value: FormDataEntryValue | null) {
  return typeof value === "string" ? value.trim() : "";
}

export async function submitFeedback(
  _prevState: FeedbackActionState,
  formData: FormData,
): Promise<FeedbackActionState> {
  const name = cleanValue(formData.get("name"));
  const email = cleanValue(formData.get("email"));
  const message = cleanValue(formData.get("message"));
  const honeypot = cleanValue(formData.get("company"));
  const formValues = { name, email, message };

  if (honeypot) {
    return { success: "Thanks for sharing this." };
  }

  if (message.length < 5) {
    return { error: "Please add at least 5 characters.", formValues };
  }

  if (message.length > 2000) {
    return { error: "Please keep feedback under 2000 characters.", formValues };
  }

  if (email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    return {
      error: "Please enter a valid email or leave it blank.",
      formValues,
    };
  }

  const supabase = await createServerSupabaseClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();
  const headerList = await headers();
  const userAgent = headerList.get("user-agent");

  const { error } = await (supabase.from as any)("feedback_submissions").insert(
    {
      user_id: user?.id ?? null,
      name: name || null,
      email: email || null,
      message,
      source: user ? "auth" : "guest",
      page_path: "/feedback",
      user_agent: userAgent,
    },
  );

  if (error) {
    return {
      error: "Could not submit feedback right now. Please try again.",
      formValues,
    };
  }

  return { success: "Thank you, your feedback helps us improve." };
}
