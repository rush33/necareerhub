import Link from "next/link";
import { Button } from "@heroui/button";
import { ArrowRightIcon } from "@heroicons/react/24/solid";

import {
  explainerDescription,
  explainerGrid,
  explainerIndex,
  explainerItem,
  explainerTitle,
  title,
} from "@/components/heroui/primitives";

export default function AboutPage() {
  return (
    <div className="space-y-16 pb-16">
      {/* Hero Section */}
      <section className="text-center max-w-4xl mx-auto px-6">
        <h1 className={title({ size: "md", className: "mb-6" })}>About Us</h1>
        <div className="mt-8 prose dark:prose-invert  mx-auto">
          <h2 className="font-bold mb-6">
            Government Jobs for North East India – Simplified
          </h2>
          <p className=" leading-relaxed">
            NE Career Hub is a dedicated job portal for North East India
            aspirants, making government exam notifications, vacancies, and
            eligibility details simple, timely, and accessible. We curate
            verified updates from official government sources and deliver them
            in a clean interface, with optional email alerts so you never miss
            deadlines or opportunities.
          </p>
        </div>
      </section>

      {/* How It Works */}
      <section className="w-full">
        <div className="max-w-5xl mx-auto px-6">
          <h2 className={title({ size: "sm", className: "text-center mb-12" })}>
            How NE Career Hub Works
          </h2>
          <div className={explainerGrid()}>
            <div className={explainerItem()}>
              <div className={explainerIndex()}>1</div>
              <div>
                <p className={explainerTitle()}>Official Sources Only</p>
                <p className={explainerDescription()}>
                  Jobs are sourced directly from official Government and PSU
                  notifications.
                </p>
              </div>
            </div>

            <div className={explainerItem()}>
              <div className={explainerIndex()}>2</div>
              <div>
                <p className={explainerTitle()}>Verified & Categorized</p>
                <p className={explainerDescription()}>
                  Every listing is reviewed and clearly categorized by state,
                  exam type, and eligibility.
                </p>
              </div>
            </div>

            <div className={explainerItem()}>
              <div className={explainerIndex()}>3</div>
              <div>
                <p className={explainerTitle()}>Updated Regularly</p>
                <p className={explainerDescription()}>
                  New openings are added as soon as official notices are
                  released.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Our Story */}
      <section className="max-w-3xl mx-auto px-6 text-center">
        <h2 className={title({ size: "sm", className: "mb-8" })}>Our Story</h2>
        <div className="mt-4 prose  max-w-none dark:prose-invert mx-auto">
          <p>
            Built by <strong>Rushad Ahmed</strong>, a Computer Science graduate
            from Barpeta, Assam. Tired of jumping between 10+ government
            websites, deciphering confusing PDFs, and missing notifications
            buried in news – I created NE Career Hub to solve exactly what I
            struggled with. Just like you, I prepare for exams and know how
            precious time is. This platform is my way of giving back to the NE
            community – reliable info, zero distractions,{" "}
            <strong>100% free</strong>.
          </p>
        </div>
      </section>

      {/* CTA Section */}
      <section className="flex flex-col text-center max-w-2xl mx-auto px-6 space-y-6">
        <h3 className={title({ size: "sm", className: "text-3xl" })}>
          Ready to Stay Ahead?
        </h3>
        <Button
          as={Link}
          endContent={<ArrowRightIcon className="h-3 w-3" />}
          href="/login"
          size="lg"
          variant="flat"
        >
          Sign up for job alerts!
        </Button>
      </section>
    </div>
  );
}
