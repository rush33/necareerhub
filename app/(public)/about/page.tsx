/* eslint-disable @next/next/no-img-element */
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
import CopyEmail from "@/components/public/copy-email/CopyEmail";

export default function AboutPage() {
  return (
    <div className="space-y-16 pb-16 px-4">
      {/* Hero Section */}
      <section className="text-left sm:text-center max-w-4xl mx-auto">
        <h1 className={title({ size: "md", className: "mb-6" })}>About</h1>
        <div className="mt-8 prose dark:prose-invert mx-auto">
          <p className="leading-relaxed">
            NE Career Hub is a job portal for government job seekers in
            Northeast India. Official notifications come from scattered sources
            — state PSC websites, university portals, department PDFs. This site
            pulls them into one place and formats them so you can quickly check
            eligibility, dates, and how to apply.
          </p>
        </div>
      </section>

      {/* How It Works */}
      <section className="w-full">
        <div className="max-w-5xl mx-auto">
          <h2
            className={title({
              size: "sm",
              className: "text-left sm:text-center mb-12",
            })}
          >
            How It Works
          </h2>
          <div className={explainerGrid()}>
            <div className={explainerItem()}>
              <div className={explainerIndex()}>1</div>
              <div>
                <p className={explainerTitle()}>Official Sources Only</p>
                <p className={explainerDescription()}>
                  Every listing comes directly from government and PSU
                  notifications — not secondhand reports or aggregated feeds.
                </p>
              </div>
            </div>

            <div className={explainerItem()}>
              <div className={explainerIndex()}>2</div>
              <div>
                <p className={explainerTitle()}>Reviewed Before Publishing</p>
                <p className={explainerDescription()}>
                  Listings are checked for accuracy and categorized by state,
                  post type, and eligibility before going live.
                </p>
              </div>
            </div>

            <div className={explainerItem()}>
              <div className={explainerIndex()}>3</div>
              <div>
                <p className={explainerTitle()}>
                  Updated as Notifications Drop
                </p>
                <p className={explainerDescription()}>
                  New openings are added as soon as the official notice is out,
                  so you&apos;re not checking a stale list.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Founder / Our Story */}
      <section className="max-w-3xl mx-auto">
        <h2
          className={title({
            size: "sm",
            className: "text-left sm:text-center mb-10",
          })}
        >
          Founder Story
        </h2>

        <div className="mt-4 flex flex-col sm:flex-row items-start gap-8">
          {/* Photo */}
          <div className="flex-shrink-0 mx-auto sm:mx-0">
            <img
              alt="Rushad Ahmed — Founder, NE Career Hub"
              className="h-[120px] w-[120px] rounded-full object-cover"
              decoding="async"
              fetchPriority="high"
              height="120"
              loading="eager"
              src="https://assets.necareerhub.in/rush.jpg"
              width="120"
            />
          </div>

          {/* Story */}
          <div className="prose dark:prose-invert max-w-none">
            <p>
              I&apos;m{" "}
              <Link
                className="font-semibold no-underline"
                href="https://www.linkedin.com/in/rushad-ahmed-a952b4243/"
                rel="noopener noreferrer"
                target="_blank"
              >
                Rushad Ahmed
              </Link>
              , from Assam. I created NE Career Hub to make government job,
              admission, scholarship, and exam notifications easier to access
              across Northeast India. Important updates are often spread across
              multiple official websites and lengthy notices, making them
              difficult to track.
            </p>
            <p>
              Unlike traditional job-notification websites, NE Career Hub
              presents information in a modern, mobile-friendly format, allows
              users to receive application deadline reminders, and helps them
              discover opportunities based on factors such as qualification,
              age, experience, and location. There are now 4,000+ signups,
              mostly from Assam and the surrounding states, which tells me the
              problem was real.
            </p>
            <p>
              The goal is simple: bring verified career opportunities together
              in one place so aspirants can spend less time searching and more
              time preparing.
            </p>
          </div>
        </div>
      </section>

      {/* Work With Me */}
      <section className="max-w-3xl mx-auto text-left sm:text-center">
        <h2 className={title({ size: "sm", className: "mb-8" })}>
          Work With Me
        </h2>
        <div className="mt-4 prose max-w-none dark:prose-invert mx-auto">
          <p>
            I do freelance web development — Next.js, Supabase, full-stack
            product work. If you have something to build, reach out:
          </p>
          <p>
            <CopyEmail />
          </p>
        </div>
      </section>

      {/* CTA Section */}
      <section className="flex flex-col text-left sm:text-center max-w-2xl mx-auto space-y-6">
        <h3 className={title({ size: "sm", className: "text-3xl" })}>
          Never miss a deadline
        </h3>
        <Button
          as="a"
          className="self-start sm:self-center"
          endContent={<ArrowRightIcon className="h-3 w-3" />}
          href="/login"
          size="lg"
          variant="flat"
        >
          Sign up for job alerts
        </Button>
      </section>
    </div>
  );
}
