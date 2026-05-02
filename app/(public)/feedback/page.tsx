import type { Metadata } from "next";

import { title } from "@/components/heroui/primitives";
import FeedbackForm from "@/components/public/feedback/FeedbackForm";

export const metadata: Metadata = {
  title: "Tell Us What To Improve | NE Career Hub",
  description:
    "Share quick feedback about your experience on NE Career Hub so we can improve the platform.",
};

export default function FeedbackPage() {
  return (
    <section className="max-w-2xl mx-auto px-4 py-10 sm:py-14">
      <h1 className={title({ size: "md" })}>Tell us what to improve</h1>

      <p className="text-default-500 mt-1 md:mt-3 text-sm md:text-base">
        Your feedback directly shapes what we build next. Share anything:
        issues, missing features, or ideas.
      </p>

      <div className="mt-8">
        <FeedbackForm />
      </div>
    </section>
  );
}
