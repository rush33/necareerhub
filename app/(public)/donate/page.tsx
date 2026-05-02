import type { Metadata } from "next";

import DonateActions from "@/components/public/donate/DonateActions";
import { title } from "@/components/heroui/primitives";

export const metadata: Metadata = {
  title: "Support This Project | NE Career Hub",
  description:
    "Support NE Career Hub through UPI. Open your preferred UPI app, copy the UPI ID, or pay using QR code.",
};

export default function DonatePage() {
  return (
    <section className="max-w-2xl mx-auto px-4 py-10 sm:py-14">
      <div className="text-left">
        <h1 className={title({ size: "md" })}>Support this project</h1>

        <p className="text-default-500 mt-1 md:mt-3  text-sm md:text-base">
          If NE Career Hub saves you time, you can support ongoing development
          with a quick UPI contribution.
        </p>
      </div>

      <div className="mt-8">
        <DonateActions />
      </div>
    </section>
  );
}
