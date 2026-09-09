export type ActionResult =
  | { success: true; error?: never }
  | { success?: never; error: string };

export type FeedbackActionState = {
  error?: string;
  success?: string;
  formValues?: {
    name?: string;
    email?: string;
    message?: string;
  };
};
